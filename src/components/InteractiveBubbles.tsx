import * as React from "react";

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

const DROPLET_COLORS = ["#7ce8ff", "#9ce62a", "#ffffff", "#b8ffe4"];

function makeBubble(w: number, h: number, spawnBelow: boolean): Bubble {
  const tier = Math.random();
  const r =
    tier < 0.22
      ? 62 + Math.random() * 28
      : tier < 0.62
        ? 34 + Math.random() * 20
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
    opacity: tier < 0.22 ? 0.48 : tier < 0.62 ? 0.6 : 0.72,
    imgIndex: Math.floor(Math.random() * BUBBLE_SRCS.length),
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

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let bubbles: Bubble[] = [];
    const droplets: Droplet[] = [];
    const ripples: Ripple[] = [];
    let rafId = 0;
    let tick = 0;

    const targetCount = () => (width < 640 ? 9 : 16);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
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
    };

    const drawStatic = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      for (const b of bubbles) {
        const img = images[b.imgIndex];
        if (!img.complete || img.naturalWidth === 0) continue;
        ctx.save();
        ctx.globalAlpha = b.opacity;
        ctx.drawImage(img, b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
        ctx.restore();
      }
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
      for (const b of bubbles) {
        const dx = b.x - px;
        const dy = b.y - py;
        const dist = Math.hypot(dx, dy);
        const reach = b.r + 72;
        if (dist > 0.5 && dist < reach) {
          const force = ((reach - dist) / reach) * 0.65;
          b.vx += (dx / dist) * force;
          b.vy += (dy / dist) * force * 0.45;
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button > 0) return;
      const px = e.clientX;
      const py = e.clientY;

      let poppedAny = false;
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        const dist = Math.hypot(px - b.x, py - b.y);
        if (dist <= b.r + 10) {
          poppedAny = true;
          const count = b.r > 45 ? 10 : 8;
          for (let k = 0; k < count; k++) {
            const angle = (k / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
            const speed = 1.8 + Math.random() * 2.8;
            droplets.push({
              x: b.x + Math.cos(angle) * (b.r * 0.35),
              y: b.y + Math.sin(angle) * (b.r * 0.35),
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 0.8,
              r: 2.2 + Math.random() * 2.8,
              life: 0,
              maxLife: 26 + Math.random() * 12,
              color: DROPLET_COLORS[k % DROPLET_COLORS.length],
            });
          }
          ripples.push({
            x: b.x,
            y: b.y,
            r: b.r * 0.6,
            maxR: b.r * 1.65 + 22,
            life: 0,
            maxLife: 24,
            popped: true,
          });
          bubbles[i] = makeBubble(width, height, true);
          break;
        }
      }

      const targetEl = e.target as HTMLElement | null;
      const insideCarousel = Boolean(targetEl?.closest('[role="region"]'));
      if (!poppedAny && !insideCarousel) {
        ripples.push({
          x: px,
          y: py,
          r: 6,
          maxR: 54,
          life: 0,
          maxLife: 26,
          popped: false,
        });
      }
    };

    const step = () => {
      rafId = 0;
      tick += 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Update & draw bubbles
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        const baseVy = -(0.35 + (95 - Math.min(88, b.r)) * 0.0085);
        b.vy += (baseVy - b.vy) * 0.04;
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
          ctx.save();
          ctx.globalAlpha = b.opacity;
          ctx.drawImage(img, b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
          ctx.restore();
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
        const alpha = (1 - t) * (rp.popped ? 0.72 : 0.48);

        ctx.save();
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
        ctx.restore();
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
        const alpha = 1 - d.life / d.maxLife;

        ctx.save();
        ctx.globalAlpha = alpha * 0.9;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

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
