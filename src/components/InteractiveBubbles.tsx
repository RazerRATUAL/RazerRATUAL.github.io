import * as React from "react";
import { audioMetrics } from "@/context/AudioProvider";

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  imgIndex: number;
}

interface EtherealMote {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  twinkleFreq: number;
  colorIdx: number;
  isStar: boolean;
}

interface TrailSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  isBubble: boolean;
}

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  maxLife: number;
  popped: boolean;
}

const BUBBLE_SRCS = [
  "/assets/frutiger/bubble-1.png",
  "/assets/frutiger/bubble-2.png",
  "/assets/frutiger/bubble-3.png",
];

const DROPLET_COLORS = ["#7ce8ff", "#9ce62a", "#ffffff", "#b8ffe4", "#ffe4fa"];
const MOTE_COLORS = [
  "255, 255, 255",
  "168, 248, 255",
  "196, 255, 196",
  "236, 255, 168",
  "255, 224, 248",
];

function createGlowSprite(rgb: string): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 32;
  c.height = 32;
  const g = c.getContext("2d");
  if (g) {
    const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.35, `rgba(${rgb}, 0.72)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, 32, 32);
  }
  return c;
}

function createStarSprite(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 32;
  c.height = 32;
  const g = c.getContext("2d");
  if (g) {
    g.fillStyle = "rgba(255, 255, 255, 0.95)";
    g.beginPath();
    g.moveTo(16, 1);
    g.quadraticCurveTo(16, 16, 31, 16);
    g.quadraticCurveTo(16, 16, 16, 31);
    g.quadraticCurveTo(16, 16, 1, 16);
    g.quadraticCurveTo(16, 16, 16, 1);
    g.fill();
  }
  return c;
}

function makeBubble(w: number, h: number, spawnBelow: boolean): Bubble {
  const tier = Math.random();
  const r =
    tier < 0.22
      ? 60 + Math.random() * 26
      : tier < 0.62
        ? 32 + Math.random() * 20
        : 15 + Math.random() * 12;

  return {
    x: r + Math.random() * Math.max(40, w - r * 2),
    y: spawnBelow ? h + r + Math.random() * 140 : Math.random() * h,
    r,
    vy: -(0.35 + (95 - Math.min(88, r)) * 0.0085),
    vx: 0,
    swayAmp: 0.2 + Math.random() * 0.35,
    swayFreq: 0.009 + Math.random() * 0.012,
    phase: Math.random() * Math.PI * 2,
    opacity: tier < 0.22 ? 0.5 : tier < 0.62 ? 0.62 : 0.74,
    imgIndex: Math.floor(Math.random() * BUBBLE_SRCS.length),
  };
}

function makeMote(w: number, h: number, spawnBelow: boolean): EtherealMote {
  return {
    x: Math.random() * w,
    y: spawnBelow ? h + 20 + Math.random() * 80 : Math.random() * h,
    r: 2.6 + Math.random() * 4.2,
    vy: -(0.18 + Math.random() * 0.3),
    vx: 0,
    swayAmp: 0.16 + Math.random() * 0.28,
    swayFreq: 0.011 + Math.random() * 0.012,
    phase: Math.random() * Math.PI * 2,
    twinkleFreq: 0.02 + Math.random() * 0.025,
    colorIdx: Math.floor(Math.random() * MOTE_COLORS.length),
    isStar: Math.random() < 0.28,
  };
}

export function InteractiveBubbles() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const images: HTMLImageElement[] = BUBBLE_SRCS.map((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
      return img;
    });

    const glowSprites = MOTE_COLORS.map((rgb) => createGlowSprite(rgb));
    const starSprite = createStarSprite();

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let bubbles: Bubble[] = [];
    let motes: EtherealMote[] = [];
    const trail: TrailSpark[] = [];
    const droplets: Droplet[] = [];
    const ripples: Ripple[] = [];
    let rafId = 0;
    let tick = 0;
    let lastTrailAt = 0;

    const targetCount = () => (width < 640 ? 7 : 18);
    const targetMoteCount = () => (width < 640 ? 10 : 28);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = width < 640 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));

      const want = targetCount();
      if (bubbles.length === 0) {
        bubbles = Array.from({ length: want }, () => makeBubble(width, height, false));
      } else if (bubbles.length < want) {
        while (bubbles.length < want) bubbles.push(makeBubble(width, height, false));
      } else if (bubbles.length > want) {
        bubbles.length = want;
      }

      const wantMotes = targetMoteCount();
      if (motes.length === 0) {
        motes = Array.from({ length: wantMotes }, () => makeMote(width, height, false));
      } else if (motes.length < wantMotes) {
        while (motes.length < wantMotes) motes.push(makeMote(width, height, false));
      } else if (motes.length > wantMotes) {
        motes.length = wantMotes;
      }
    };

    const drawMote = (m: EtherealMote, alpha: number, scaleBoost = 1) => {
      const size = m.r * 6.4 * scaleBoost;
      ctx.globalAlpha = alpha;
      ctx.drawImage(glowSprites[m.colorIdx], m.x - size * 0.5, m.y - size * 0.5, size, size);
      if (m.isStar) {
        const starSize = m.r * 4.2 * scaleBoost;
        ctx.drawImage(starSprite, m.x - starSize * 0.5, m.y - starSize * 0.5, starSize, starSize);
      }
    };

    const drawStatic = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      for (const m of motes) {
        drawMote(m, 0.52);
      }
      for (const b of bubbles) {
        const img = images[b.imgIndex];
        if (!img.complete || img.naturalWidth === 0) continue;
        ctx.globalAlpha = b.opacity;
        ctx.drawImage(img, b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
      }
      ctx.globalAlpha = 1;
    };

    resize();
    images.forEach((img) => {
      img.addEventListener("load", () => {
        if (reducedMotion) drawStatic();
      });
    });

    if (reducedMotion) {
      drawStatic();
      window.addEventListener("resize", () => {
        resize();
        drawStatic();
      });
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const px = e.clientX;
      const py = e.clientY;
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        const dx = b.x - px;
        const dy = b.y - py;
        const reach = b.r + 74;
        const d2 = dx * dx + dy * dy;
        if (d2 > 0.25 && d2 < reach * reach) {
          const dist = Math.sqrt(d2);
          const force = ((reach - dist) / reach) * 0.65;
          b.vx += (dx / dist) * force;
          b.vy += (dy / dist) * force * 0.45;
        }
      }
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const dx = m.x - px;
        const dy = m.y - py;
        const reach = 78;
        const d2 = dx * dx + dy * dy;
        if (d2 > 0.25 && d2 < reach * reach) {
          const dist = Math.sqrt(d2);
          const force = ((reach - dist) / reach) * 0.38;
          m.vx += (dx / dist) * force;
          m.vy += (dy / dist) * force * 0.35;
        }
      }

      const now = performance.now();
      if (now - lastTrailAt > 48 && trail.length < 26) {
        lastTrailAt = now;
        trail.push({
          x: px + (Math.random() - 0.5) * 14,
          y: py + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 0.7,
          vy: -(0.45 + Math.random() * 0.8),
          r: 2.5 + Math.random() * 3.5,
          life: 0,
          maxLife: 24 + Math.random() * 12,
          isBubble: Math.random() < 0.55,
        });
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button > 0) return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest('[role="dialog"]')) return;

      const px = e.clientX;
      const py = e.clientY;

      let poppedAny = false;
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        const dx = px - b.x;
        const dy = py - b.y;
        const hitR = b.r + 12;
        if (dx * dx + dy * dy <= hitR * hitR) {
          poppedAny = true;
          const count = b.r > 45 ? 11 : 8;
          for (let k = 0; k < count; k++) {
            const angle = (k / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
            const speed = 1.9 + Math.random() * 3.1;
            droplets.push({
              x: b.x + Math.cos(angle) * (b.r * 0.35),
              y: b.y + Math.sin(angle) * (b.r * 0.35),
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 0.85,
              r: 2.4 + Math.random() * 2.8,
              life: 0,
              maxLife: 28 + Math.random() * 12,
              color: DROPLET_COLORS[k % DROPLET_COLORS.length],
            });
          }
          for (let s = 0; s < 4; s++) {
            const angle = (s / 4) * Math.PI * 2 + Math.random() * 0.5;
            trail.push({
              x: b.x + Math.cos(angle) * (b.r * 0.4),
              y: b.y + Math.sin(angle) * (b.r * 0.4),
              vx: Math.cos(angle) * 1.4,
              vy: Math.sin(angle) * 1.4 - 0.5,
              r: 4.5 + Math.random() * 2,
              life: 0,
              maxLife: 26,
              isBubble: false,
            });
          }
          ripples.push({
            x: b.x,
            y: b.y,
            r: b.r * 0.58,
            maxR: b.r * 1.75 + 26,
            life: 0,
            maxLife: 26,
            popped: true,
          });
          bubbles[i] = makeBubble(width, height, true);
          break;
        }
      }

      const insideInteractive = Boolean(
        targetEl?.closest('[role="region"], [data-aero-player], [role="dialog"]'),
      );
      if (!poppedAny && !insideInteractive) {
        ripples.push({
          x: px,
          y: py,
          r: 6,
          maxR: 58,
          life: 0,
          maxLife: 28,
          popped: false,
        });
        for (let k = 0; k < 3; k++) {
          trail.push({
            x: px + (Math.random() - 0.5) * 18,
            y: py + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 0.9,
            vy: -(0.8 + Math.random() * 0.9),
            r: 3 + Math.random() * 2.5,
            life: 0,
            maxLife: 26,
            isBubble: true,
          });
        }
      }
    };

    const step = () => {
      rafId = 0;
      tick += 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const playing = audioMetrics.isPlaying;
      const bass = playing ? audioMetrics.bass : 0;
      const speedMultiplier = playing
        ? 2.1 + bass * 2.6 + audioMetrics.energy * 1.4
        : 1;

      // Update & draw ethereal light motes (pre-rendered sprites, calm speed)
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.vx *= 0.94;
        m.vy += (-0.24 - m.vy) * 0.025;
        m.x += m.vx + Math.sin(tick * m.swayFreq + m.phase) * m.swayAmp;
        m.y += m.vy;

        if (m.x < -16) m.x = width + 16;
        if (m.x > width + 16) m.x = -16;
        if (m.y < -24) {
          motes[i] = makeMote(width, height, true);
          continue;
        }

        const twinkle = Math.min(
          1,
          0.36 + 0.44 * (0.5 + 0.5 * Math.sin(tick * m.twinkleFreq + m.phase)),
        );
        drawMote(m, twinkle);
      }

      // Update & draw cursor stardust / micro-bubble trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const tItem = trail[i];
        tItem.life += 1;
        if (tItem.life >= tItem.maxLife) {
          trail.splice(i, 1);
          continue;
        }
        tItem.x += tItem.vx;
        tItem.y += tItem.vy;
        const alpha = (1 - tItem.life / tItem.maxLife) * 0.85;
        ctx.globalAlpha = alpha;

        if (tItem.isBubble) {
          ctx.strokeStyle = "#ffffff";
          ctx.fillStyle = "rgba(168, 248, 255, 0.32)";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(tItem.x, tItem.y, tItem.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          const starSize = tItem.r * 2.8;
          ctx.drawImage(
            starSprite,
            tItem.x - starSize * 0.5,
            tItem.y - starSize * 0.5,
            starSize,
            starSize,
          );
        }
      }

      // Update & draw bubbles (only bubbles speed up when music plays)
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        const baseVy =
          -(0.35 + (95 - Math.min(88, b.r)) * 0.0085) * speedMultiplier;
        b.vy += (baseVy - b.vy) * 0.06;
        b.vx *= 0.94;
        b.x += b.vx + Math.sin(tick * b.swayFreq + b.phase) * b.swayAmp;
        b.y += b.vy;

        if (b.x < -b.r) b.x = width + b.r;
        if (b.x > width + b.r) b.x = -b.r;
        if (b.y < -b.r * 1.5) {
          bubbles[i] = makeBubble(width, height, true);
          continue;
        }

        const img = images[b.imgIndex];
        if (img.complete && img.naturalWidth > 0) {
          ctx.globalAlpha = b.opacity;
          ctx.drawImage(img, b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
        }
      }

      // Update & draw water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.life += 1;
        const t = rp.life / rp.maxLife;
        if (t >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const eased = 1 - Math.pow(1 - t, 3);
        const radius = rp.r + (rp.maxR - rp.r) * eased;
        const alpha = (1 - t) * (rp.popped ? 0.74 : 0.5);

        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = rp.popped
          ? `rgba(156, 247, 94, ${alpha})`
          : `rgba(124, 232, 255, ${alpha})`;
        ctx.lineWidth = rp.popped ? 2.2 : 1.8;
        ctx.stroke();

        if (radius > 14) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, radius * 0.68, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.75})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // Update & draw popped water droplets
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.life += 1;
        if (d.life >= d.maxLife) {
          droplets.splice(i, 1);
          continue;
        }
        d.vy += 0.08;
        d.vx *= 0.96;
        d.x += d.vx;
        d.y += d.vy;
        ctx.globalAlpha = (1 - d.life / d.maxLife) * 0.9;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(step);
    };

    const start = () => {
      if (!rafId && document.visibilityState === "visible") {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        start();
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
    />
  );
}
