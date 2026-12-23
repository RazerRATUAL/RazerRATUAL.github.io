import * as React from "react";

export interface TrackItem {
  id: string;
  title: string;
  src: string;
  accent: string;
}

export const PLAYLIST: TrackItem[] = [
  {
    id: "angelic",
    title: "Angelic",
    src: "/assets/angelic.mp3",
    accent: "#7ce8ff",
  },
  {
    id: "bubbles",
    title: "Bubbles",
    src: "/assets/bubbles.mp3",
    accent: "#8df53d",
  },
  {
    id: "petal",
    title: "Petal",
    src: "/assets/petal.mp3",
    accent: "#c8ff9e",
  },
];

export interface AudioMetrics {
  bass: number;
  mid: number;
  treble: number;
  energy: number;
  beat: number;
  beatDecay: number;
  isPlaying: boolean;
  bins: Uint8Array;
}

export const audioMetrics: AudioMetrics = {
  bass: 0,
  mid: 0,
  treble: 0,
  energy: 0,
  beat: 0,
  beatDecay: 0,
  isPlaying: false,
  bins: new Uint8Array(64),
};

interface AudioContextValue {
  tracks: TrackItem[];
  currentIndex: number;
  currentTrack: TrackItem;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  play: () => Promise<void>;
  pause: () => void;
  stop: () => void;
  togglePlay: () => Promise<void>;
  nextTrack: () => void;
  prevTrack: () => void;
  selectTrack: (idx: number) => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  seek: (sec: number) => void;
  startWithMusic: () => void;
  startWithoutMusic: () => void;
}

const AudioCtx = React.createContext<AudioContextValue | null>(null);

function resetAudioMetrics() {
  audioMetrics.bass = 0;
  audioMetrics.mid = 0;
  audioMetrics.treble = 0;
  audioMetrics.energy = 0;
  audioMetrics.beat = 0;
  audioMetrics.beatDecay = 0;
  audioMetrics.isPlaying = false;
  audioMetrics.bins.fill(0);
  if (typeof document !== "undefined") {
    const root = document.documentElement.style;
    root.setProperty("--audio-bass", "0");
    root.setProperty("--audio-mid", "0");
    root.setProperty("--audio-treble", "0");
    root.setProperty("--audio-energy", "0");
    root.setProperty("--audio-beat", "0");
  }
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(false);
  const [volume, setVolumeState] = React.useState(0.55);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);

  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const webCtxRef = React.useRef<AudioContext | null>(null);
  const analyserRef = React.useRef<AnalyserNode | null>(null);
  const freqDataRef = React.useRef<Uint8Array<ArrayBuffer> | null>(null);
  const currentIndexRef = React.useRef(0);
  const isPlayingRef = React.useRef(false);

  currentIndexRef.current = currentIndex;
  isPlayingRef.current = isPlaying;

  React.useEffect(() => {
    const audio = new Audio();
    audio.preload = "none";
    audio.crossOrigin = "anonymous";
    audio.src = PLAYLIST[0].src;
    audio.volume = 0.55;
    audioRef.current = audio;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const onLoadedMeta = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onPlay = () => {
      setIsPlaying(true);
      audioMetrics.isPlaying = true;
    };
    const onPause = () => {
      setIsPlaying(false);
      resetAudioMetrics();
    };
    const onEnded = () => {
      const next = (currentIndexRef.current + 1) % PLAYLIST.length;
      setCurrentIndex(next);
      currentIndexRef.current = next;
      audio.src = PLAYLIST[next].src;
      audio.load();
      audio.play().catch(() => {});
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMeta);
    audio.addEventListener("durationchange", onLoadedMeta);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMeta);
      audio.removeEventListener("durationchange", onLoadedMeta);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
      resetAudioMetrics();
      webCtxRef.current?.close().catch(() => {});
    };
  }, []);

  const ensureAnalyser = React.useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!webCtxRef.current && typeof window !== "undefined") {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (Ctor) {
        const ctx = new Ctor();
        const source = ctx.createMediaElementSource(audio);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.76;
        source.connect(analyser);
        analyser.connect(ctx.destination);
        webCtxRef.current = ctx;
        analyserRef.current = analyser;
        freqDataRef.current = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
      }
    }

    if (webCtxRef.current && webCtxRef.current.state === "suspended") {
      webCtxRef.current.resume().catch(() => {});
    }
  }, []);

  React.useEffect(() => {
    if (!isPlaying) {
      resetAudioMetrics();
      return;
    }

    let rafId = 0;
    let frame = 0;
    let smoothBass = 0;
    let smoothMid = 0;
    let smoothTreble = 0;
    let beatDecay = 0;

    const tick = () => {
      rafId = 0;
      if (!isPlayingRef.current || document.visibilityState !== "visible") {
        return;
      }

      const analyser = analyserRef.current;
      const data = freqDataRef.current;

      if (analyser && data) {
        analyser.getByteFrequencyData(data);

        let bassSum = 0;
        for (let i = 0; i < 6; i++) bassSum += data[i];
        const rawBass = Math.min(1, (bassSum / (6 * 255)) * 1.35);

        let midSum = 0;
        for (let i = 6; i < 20; i++) midSum += data[i];
        const rawMid = Math.min(1, (midSum / (14 * 255)) * 1.45);

        let trebleSum = 0;
        for (let i = 20; i < 40; i++) trebleSum += data[i];
        const rawTreble = Math.min(1, (trebleSum / (20 * 255)) * 1.65);

        const prevBass = smoothBass;
        smoothBass += (rawBass - smoothBass) * 0.34;
        smoothMid += (rawMid - smoothMid) * 0.28;
        smoothTreble += (rawTreble - smoothTreble) * 0.28;

        const isBeat = rawBass > Math.max(0.22, prevBass * 1.16) ? 1 : 0;
        beatDecay = beatDecay * 0.86;
        if (isBeat) {
          beatDecay = Math.min(1, beatDecay + 0.85);
        }

        audioMetrics.bass = smoothBass;
        audioMetrics.mid = smoothMid;
        audioMetrics.treble = smoothTreble;
        audioMetrics.energy = Math.min(1, smoothBass * 0.5 + smoothMid * 0.35 + smoothTreble * 0.15);
        audioMetrics.beat = isBeat;
        audioMetrics.beatDecay = beatDecay;
        audioMetrics.isPlaying = true;

        const binCount = Math.min(64, data.length);
        for (let i = 0; i < binCount; i++) {
          audioMetrics.bins[i] = data[i];
        }

        frame += 1;
        if (frame % 2 === 0) {
          const root = document.documentElement.style;
          root.setProperty("--audio-bass", smoothBass.toFixed(3));
          root.setProperty("--audio-mid", smoothMid.toFixed(3));
          root.setProperty("--audio-treble", smoothTreble.toFixed(3));
          root.setProperty("--audio-energy", audioMetrics.energy.toFixed(3));
          root.setProperty("--audio-beat", beatDecay.toFixed(3));
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (isPlayingRef.current && !rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying]);

  const play = React.useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    ensureAnalyser();
    try {
      await audio.play();
    } catch {
      // Browser autoplay restriction fallback
    }
  }, [ensureAnalyser]);

  const pause = React.useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const stop = React.useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    setCurrentTime(0);
  }, []);

  const togglePlay = React.useCallback(async () => {
    if (isPlayingRef.current) {
      pause();
    } else {
      await play();
    }
  }, [pause, play]);

  const selectTrack = React.useCallback(
    (idx: number) => {
      const safeIdx = ((idx % PLAYLIST.length) + PLAYLIST.length) % PLAYLIST.length;
      const audio = audioRef.current;
      setCurrentIndex(safeIdx);
      currentIndexRef.current = safeIdx;
      setCurrentTime(0);
      if (!audio) return;
      audio.src = PLAYLIST[safeIdx].src;
      audio.load();
      ensureAnalyser();
      audio.play().catch(() => {});
    },
    [ensureAnalyser],
  );

  const nextTrack = React.useCallback(() => {
    selectTrack(currentIndexRef.current + 1);
  }, [selectTrack]);

  const prevTrack = React.useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    selectTrack(currentIndexRef.current - 1);
  }, [selectTrack]);

  const setVolume = React.useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
      if (clamped > 0 && audioRef.current.muted) {
        audioRef.current.muted = false;
        setIsMuted(false);
      }
    }
  }, []);

  const toggleMute = React.useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, []);

  const seek = React.useCallback((sec: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    const clamped = Math.max(0, Math.min(audio.duration, sec));
    audio.currentTime = clamped;
    setCurrentTime(clamped);
  }, []);

  const startWithMusic = React.useCallback(() => {
    void play();
  }, [play]);

  const startWithoutMusic = React.useCallback(() => {
    pause();
  }, [pause]);

  const value = React.useMemo<AudioContextValue>(
    () => ({
      tracks: PLAYLIST,
      currentIndex,
      currentTrack: PLAYLIST[currentIndex] ?? PLAYLIST[0],
      isPlaying,
      isMuted,
      volume,
      currentTime,
      duration,
      play,
      pause,
      stop,
      togglePlay,
      nextTrack,
      prevTrack,
      selectTrack,
      setVolume,
      toggleMute,
      seek,
      startWithMusic,
      startWithoutMusic,
    }),
    [
      currentIndex,
      isPlaying,
      isMuted,
      volume,
      currentTime,
      duration,
      play,
      pause,
      stop,
      togglePlay,
      nextTrack,
      prevTrack,
      selectTrack,
      setVolume,
      toggleMute,
      seek,
      startWithMusic,
      startWithoutMusic,
    ],
  );

  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}

export function useAudio(): AudioContextValue {
  const ctx = React.useContext(AudioCtx);
  if (!ctx) {
    throw new Error("useAudio must be used inside AudioProvider");
  }
  return ctx;
}
