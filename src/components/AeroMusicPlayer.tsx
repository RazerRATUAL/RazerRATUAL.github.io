import * as React from "react";
import { Pause, Play } from "lucide-react";
import { audioMetrics, useAudio } from "@/context/AudioProvider";
import { generateOrganicRadii } from "@/lib/organic-shapes";

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

type VizMode = "bars" | "wave" | "peaks";

export function AeroMusicPlayer() {
  const {
    tracks,
    currentIndex,
    currentTrack,
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    stop,
    togglePlay,
    nextTrack,
    prevTrack,
    selectTrack,
    setVolume,
    toggleMute,
    seek,
  } = useAudio();

  const [minimized, setMinimized] = React.useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false,
  );
  const [playlistOpen, setPlaylistOpen] = React.useState(false);
  const [vizMode, setVizMode] = React.useState<VizMode>("bars");

  const miniRadii = React.useMemo(() => generateOrganicRadii(22, 34), []);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const volumeDragRef = React.useRef<{ startY: number; startVol: number } | null>(null);

  // Live 16x7 LCD LED Matrix Visualizer (stops RAF when paused or minimized)
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || minimized) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cols = 16;
    const rows = 7;
    const w = canvas.width;
    const h = canvas.height;
    const gapX = 2;
    const gapY = 1.5;
    const cellW = (w - gapX * (cols - 1)) / cols;
    const cellH = (h - gapY * (rows - 1)) / rows;
    const peaks = new Array<number>(cols).fill(0);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (let c = 0; c < cols; c++) {
        const binIdx = vizMode === "wave"
          ? Math.abs(c - cols / 2) * 2
          : Math.min(31, c * 2);
        const raw = audioMetrics.isPlaying ? (audioMetrics.bins[binIdx] || 0) / 255 : 0;
        const level = vizMode === "wave"
          ? Math.max(1, Math.round((0.15 + raw * 0.95) * rows))
          : Math.round(raw * rows);

        if (level > peaks[c]) {
          peaks[c] = level;
        } else {
          peaks[c] = Math.max(0, peaks[c] - 0.14);
        }

        for (let r = 0; r < rows; r++) {
          const rowFromBottom = rows - 1 - r;
          const isLit = rowFromBottom < level;
          const isPeak = vizMode === "peaks" && Math.floor(peaks[c]) === rowFromBottom && peaks[c] > 0.6;
          const x = c * (cellW + gapX);
          const y = r * (cellH + gapY);

          if (isLit || isPeak) {
            ctx.fillStyle = rowFromBottom >= rows - 2 ? "#f4ffe8" : "#a8ff52";
          } else {
            ctx.fillStyle = "rgba(18, 92, 14, 0.36)";
          }
          ctx.fillRect(x, y, cellW, cellH);
        }
      }
    };

    if (!isPlaying) {
      draw();
      return;
    }

    let rafId = 0;
    const tick = () => {
      draw();
      if (audioMetrics.isPlaying && document.visibilityState === "visible") {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [minimized, isPlaying, vizMode]);

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seek(ratio * duration);
  };

  const handleVolumePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    volumeDragRef.current = { startY: e.clientY, startVol: volume };
  };

  const handleVolumePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!volumeDragRef.current) return;
    const dy = volumeDragRef.current.startY - e.clientY;
    setVolume(volumeDragRef.current.startVol + dy / 90);
  };

  const handleVolumePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!volumeDragRef.current) return;
    const dy = Math.abs(volumeDragRef.current.startY - e.clientY);
    volumeDragRef.current = null;
    if (dy < 4) {
      // Single click steps volume up or wraps around
      setVolume(volume > 0.85 ? 0.25 : Math.min(1, volume + 0.2));
    }
  };

  const cycleVizMode = () => {
    setVizMode((prev) => (prev === "bars" ? "wave" : prev === "wave" ? "peaks" : "bars"));
  };

  return (
    <aside
      data-aero-player
      aria-label="Frutiger Aero music player"
      className="fixed right-3 z-40 sm:right-5"
      style={{
        bottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))",
      }}
    >
      {minimized ? (
        <div
          className="flex items-center gap-1.5 border border-white/88 px-2 py-1.5 shadow-[0_12px_30px_rgba(40,118,22,0.26),0_0_24px_rgba(124,232,255,0.34),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md sm:gap-2 sm:px-2.5 sm:py-2"
          style={{
            borderRadius: miniRadii.outer,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(182,249,174,0.54) 48%, rgba(118,196,30,0.58) 100%)",
          }}
        >
          <button
            type="button"
            onClick={() => setMinimized(false)}
            aria-label="Restore music player"
            className="relative flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/85 bg-white/65 p-1 transition-transform duration-150 hover:scale-105 sm:size-9"
          >
            <img
              src="/assets/visualizer.png"
              alt=""
              draggable={false}
              className="h-full w-full object-contain"
            />
          </button>

          <button
            type="button"
            onClick={() => void togglePlay()}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            className="aero-gel-btn size-8 sm:size-9"
          >
            {isPlaying ? (
              <Pause className="size-3.5 sm:size-4" aria-hidden="true" />
            ) : (
              <Play className="size-3.5 translate-x-[1px] sm:size-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMinimized(false)}
            aria-label={`Expand player (${currentTrack.title})`}
            className="max-w-[120px] truncate cursor-pointer rounded-full border border-white/80 bg-white/65 px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:bg-white/90 sm:max-w-none sm:text-sm"
          >
            {currentTrack.title}
          </button>
        </div>
      ) : (
        <div className="relative flex max-w-[calc(100vw-1.5rem)] flex-col items-end gap-2">
          {/* Floating 3-Track Playlist Drawer */}
          {playlistOpen && (
            <div
              role="region"
              aria-label="Playlist"
              className="w-[196px] border border-white/90 p-2 shadow-[0_14px_34px_rgba(32,108,16,0.28),0_0_24px_rgba(124,232,255,0.36)] backdrop-blur-md sm:w-[232px]"
              style={{
                borderRadius: miniRadii.outer,
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(182,249,174,0.62) 55%, rgba(118,196,30,0.64) 100%)",
              }}
            >
              <div
                className="flex flex-col gap-1 border border-white/80 p-2"
                style={{
                  borderRadius: miniRadii.inner,
                  background: "rgba(246, 254, 232, 0.9)",
                }}
              >
                {tracks.map((track, idx) => {
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => selectTrack(idx)}
                      className={`flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition-colors duration-150 ${
                        active
                          ? "bg-[#4e960e] text-white shadow-[0_2px_8px_rgba(78,150,14,0.32)]"
                          : "text-[var(--text-primary)] hover:bg-[#d8f6a6]"
                      }`}
                    >
                      <span>{track.title}</span>
                      <span className="tabular-nums opacity-80">0{idx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Authentic /assets/visualizer.png Skin */}
          <div
            className="relative w-[228px] sm:w-[332px]"
            style={{
              aspectRatio: "425 / 382",
            }}
          >
            <img
              src="/assets/visualizer.png"
              alt="Frutiger Aero audio player"
              draggable={false}
              className="pointer-events-none h-full w-full select-none object-contain drop-shadow-[0_14px_28px_rgba(24,96,12,0.34)]"
            />

            {/* Live LCD LED Matrix Overlay */}
            <canvas
              ref={canvasRef}
              width={144}
              height={36}
              aria-hidden="true"
              className="pointer-events-none absolute top-[28.2%] left-[35.5%] h-[9.4%] w-[33.5%] rounded-[2px]"
              style={{
                background: "rgba(5, 114, 12, 0.9)",
              }}
            />

            {/* Live LCD Track Title Overlay */}
            <div
              className="pointer-events-none absolute top-[38.2%] left-[25.5%] flex h-[6.2%] w-[42%] items-center gap-1.5 overflow-hidden px-1"
              style={{
                background: "rgba(6, 124, 14, 0.88)",
              }}
            >
              <span
                className={`size-1.5 shrink-0 rounded-full ${
                  isPlaying ? "bg-[#c8ff6e]" : "bg-[#6ad442]/60"
                }`}
              />
              <span className="font-display truncate text-[8px] font-bold tracking-wider text-[#eaffd8] uppercase sm:text-[11px]">
                {currentTrack.title}
              </span>
            </div>

            {/* Live LCD TIME & TOTAL Overlay (masks static 00:00 on skin) */}
            <div
              className="pointer-events-none absolute top-[45%] left-[23.8%] flex h-[8.8%] w-[30.5%] items-center justify-between px-1 sm:px-1.5"
              style={{
                background: "linear-gradient(180deg, #068914 0%, #05710e 100%)",
              }}
            >
              <span className="font-mono text-[10px] font-extrabold tracking-tight text-[#eaffdc] tabular-nums sm:text-[15px]">
                {formatTime(currentTime)}
              </span>
              <span className="font-mono text-[8px] font-bold tracking-tight text-[#b6ff94] tabular-nums sm:text-[11px]">
                {formatTime(duration)}
              </span>
            </div>

            {/* Skin Chrome Hotspots: Minimize (-), Playlist Toggle, Close (X) */}
            <button
              type="button"
              onClick={() => setMinimized(true)}
              aria-label="Minimize music player"
              className="absolute top-[16.5%] left-[50%] h-[7%] w-[7%] cursor-pointer rounded-full bg-transparent focus-visible:outline-white"
            />
            <button
              type="button"
              onClick={() => setPlaylistOpen((p) => !p)}
              aria-label="Toggle track playlist"
              aria-expanded={playlistOpen}
              className="absolute top-[16.5%] left-[57%] h-[7.5%] w-[6.5%] cursor-pointer rounded-full bg-transparent focus-visible:outline-white"
            />
            <button
              type="button"
              onClick={() => setMinimized(true)}
              aria-label="Collapse music player"
              className="absolute top-[16.5%] left-[63.5%] h-[7%] w-[7.5%] cursor-pointer rounded-full bg-transparent focus-visible:outline-white"
            />

            {/* Side LCD Icons: Folder / List -> Playlist, EQ Bars -> Viz Mode */}
            <button
              type="button"
              onClick={() => setPlaylistOpen((p) => !p)}
              aria-label="Open track list"
              className="absolute top-[30%] left-[71.5%] h-[11%] w-[7%] cursor-pointer rounded bg-transparent"
            />
            <button
              type="button"
              onClick={cycleVizMode}
              aria-label={`Switch visualizer mode (current: ${vizMode})`}
              title={`Visualizer: ${vizMode}`}
              className="absolute top-[43%] left-[65.5%] h-[7%] w-[7%] cursor-pointer rounded bg-transparent"
            />

            {/* Interactive Seek Bar Overlay */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Track seek bar"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              onClick={handleSeek}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") seek(currentTime - 5);
                if (e.key === "ArrowRight") seek(currentTime + 5);
              }}
              className="absolute top-[60.8%] left-[16.5%] flex h-[5.8%] w-[41.2%] cursor-pointer items-center px-0.5"
            >
              <div
                className="h-[38%] rounded-full transition-[width] duration-100"
                style={{
                  width: `${progressPct}%`,
                  background: "linear-gradient(90deg, #a8ff4f 0%, #4eb80c 100%)",
                }}
              />
              <span
                className="pointer-events-none absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-[#a8ff52] shadow-[0_0_8px_rgba(141,245,61,0.85)]"
                style={{ left: `${progressPct}%` }}
              />
            </div>

            {/* 4 Glossy Transport Hotspots: Play/Pause, Stop, Prev, Next */}
            <button
              type="button"
              onClick={() => void togglePlay()}
              aria-label={isPlaying ? "Pause" : "Play"}
              className={`absolute top-[68.5%] left-[17%] h-[11.5%] w-[10.4%] cursor-pointer rounded-full transition-shadow duration-150 ${
                isPlaying
                  ? "shadow-[0_0_14px_rgba(141,245,61,0.85)] ring-2 ring-white/80"
                  : "hover:bg-white/20"
              }`}
            />
            <button
              type="button"
              onClick={stop}
              aria-label="Stop"
              className="absolute top-[68.5%] left-[28%] h-[11.5%] w-[10.4%] cursor-pointer rounded-full hover:bg-white/20"
            />
            <button
              type="button"
              onClick={prevTrack}
              aria-label="Previous track"
              className="absolute top-[68.5%] left-[39%] h-[11.5%] w-[10.4%] cursor-pointer rounded-full hover:bg-white/20"
            />
            <button
              type="button"
              onClick={nextTrack}
              aria-label="Next track"
              className="absolute top-[68.5%] left-[50%] h-[11.5%] w-[10.4%] cursor-pointer rounded-full hover:bg-white/20"
            />

            {/* Mute Speaker Hotspot */}
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute" : "Mute"}
              className="absolute top-[50.5%] left-[74.5%] flex h-[8.2%] w-[8.2%] cursor-pointer items-center justify-center rounded-full hover:bg-white/20"
            >
              {isMuted && (
                <span
                  aria-hidden="true"
                  className="h-[2px] w-5 rotate-45 rounded-full bg-red-600 shadow-[0_0_4px_#fff]"
                />
              )}
            </button>

            {/* Interactive Bass-Pulsing Red-Ring Volume Dial */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Volume dial"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(volume * 100)}
              onPointerDown={handleVolumePointerDown}
              onPointerMove={handleVolumePointerMove}
              onPointerUp={handleVolumePointerUp}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp" || e.key === "ArrowRight") setVolume(volume + 0.08);
                if (e.key === "ArrowDown" || e.key === "ArrowLeft") setVolume(volume - 0.08);
              }}
              className="absolute top-[56%] left-[60.5%] h-[18.8%] w-[17.5%] cursor-ns-resize rounded-full"
            >
              {/* Bass-reactive red aura ring */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 rounded-full border-2 border-[#ff425e]"
                style={{
                  opacity: "calc(0.25 + var(--audio-bass, 0) * 0.75)",
                  transform: "scale(calc(0.96 + var(--audio-beat, 0) * 0.14))",
                }}
              />
              {/* Dial rotation indicator dot */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 rounded-full"
                style={{
                  transform: `rotate(${-135 + volume * 270}deg)`,
                }}
              >
                <span className="absolute top-0.5 left-1/2 size-2 -translate-x-1/2 rounded-full bg-[#ff425e] shadow-[0_0_6px_rgba(255,66,94,0.9)]" />
              </span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
