import * as React from "react";

interface ScrollZoomProps {
  children: React.ReactNode;
  className?: string;
}

export function ScrollZoom({ children, className }: ScrollZoomProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile =
      window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 640;

    if (reduced || isMobile) {
      el.style.transform = "none";
      el.style.opacity = "1";
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Progress from 0 (entering bottom) to 1 (settled into comfortable view)
      const raw = (vh - rect.top) / (vh * 0.68);
      const p = Math.max(0, Math.min(1, raw));
      const eased = 1 - Math.pow(1 - p, 3);
      const scale = 0.955 + 0.045 * eased;
      const y = 26 * (1 - eased);
      const opacity = 0.8 + 0.2 * eased;

      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={className} style={{ transformOrigin: "center top" }}>
      {children}
    </div>
  );
}
