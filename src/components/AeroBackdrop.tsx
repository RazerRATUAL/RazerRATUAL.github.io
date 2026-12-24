import * as React from "react";

export function AeroBackdrop() {
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let pointerRaf = 0;
    let scrollRaf = 0;

    const tickPointer = () => {
      pointerRaf = 0;
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;
      el.style.setProperty("--px", `${curX.toFixed(2)}px`);
      el.style.setProperty("--py", `${curY.toFixed(2)}px`);

      if (Math.abs(targetX - curX) > 0.03 || Math.abs(targetY - curY) > 0.03) {
        pointerRaf = window.requestAnimationFrame(tickPointer);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      targetX = nx * 2;
      targetY = ny * 2;
      if (!pointerRaf) pointerRaf = window.requestAnimationFrame(tickPointer);
    };

    const isMobile = window.innerWidth < 640;

    const updateScroll = () => {
      scrollRaf = 0;
      const clampedY = Math.min(2400, Math.max(0, window.scrollY || 0));
      el.style.setProperty("--sy", `${clampedY.toFixed(1)}px`);
    };

    const onScroll = () => {
      if (!scrollRaf) scrollRaf = window.requestAnimationFrame(updateScroll);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    if (!isMobile) {
      updateScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      if (pointerRaf) window.cancelAnimationFrame(pointerRaf);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener("pointermove", onPointerMove);
      if (!isMobile) {
        window.removeEventListener("scroll", onScroll);
      }
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={{ contain: "layout paint" }}
      aria-hidden="true"
    >
      {/* Far Plane: Sunlit Skybox + Breathing Halo Orbs */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          transform:
            "translate3d(calc(var(--px, 0px) * -6), calc(var(--py, 0px) * -4 + var(--sy, 0px) * -0.04), 0)",
        }}
      >
        <img
          src="/assets/frutiger/skybox-1.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-skybox pointer-events-none absolute inset-x-0 top-0 h-56 w-full object-cover sm:h-96"
          style={{
            maskImage: "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 100%)",
          }}
        />

        <div className="aero-audio-orb pointer-events-none absolute -top-24 left-[10%] h-[340px] w-[340px] sm:h-[480px] sm:w-[480px]">
          <div
            className="aero-orb-breathe h-full w-full"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.68) 0%, rgba(168,248,255,0.32) 42%, transparent 72%)",
            }}
          />
        </div>
        <div className="aero-audio-orb pointer-events-none absolute top-[30%] right-[4%] hidden h-[400px] w-[400px] sm:block">
          <div
            className="aero-orb-breathe h-full w-full"
            style={{
              background:
                "radial-gradient(circle, rgba(196,255,222,0.56) 0%, rgba(124,232,255,0.26) 46%, transparent 72%)",
              animationDelay: "-5s",
            }}
          />
        </div>
        <div className="aero-audio-orb pointer-events-none absolute bottom-[8%] left-[16%] h-[300px] w-[300px] sm:h-[440px] sm:w-[440px]">
          <div
            className="aero-orb-breathe h-full w-full"
            style={{
              background:
                "radial-gradient(circle, rgba(236,255,176,0.54) 0%, rgba(156,230,42,0.22) 48%, transparent 74%)",
              animationDelay: "-8.5s",
            }}
          />
        </div>
      </div>

      {/* Angled Ethereal Sunlit God-Rays */}
      <div
        className="aero-godray -top-28 left-[14%] h-[88vh] w-44 sm:w-64"
        style={{
          opacity: "calc(0.55 + var(--audio-energy, 0) * 0.45)",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.52) 0%, rgba(188,252,255,0.18) 45%, transparent 90%)",
        }}
      />
      <div
        className="aero-godray -top-20 left-[52%] hidden h-[84vh] w-56 sm:block"
        style={{
          opacity: "calc(0.5 + var(--audio-energy, 0) * 0.45)",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.44) 0%, rgba(206,255,192,0.16) 48%, transparent 90%)",
          animationDelay: "-7.5s",
        }}
      />

      {/* Sweeping Prism & Light Ribbons */}
      <div
        className="aero-prism-ribbon top-[26%] -left-[20vw] -rotate-6"
        style={{ opacity: "calc(0.65 + var(--audio-energy, 0) * 0.35)" }}
      />
      <div className="aero-ribbon aero-ribbon-1 pointer-events-none" />
      <div className="aero-ribbon aero-ribbon-2 pointer-events-none hidden sm:block" />

      {/* Mid Plane: Clouds, Flares, Aero Globe & Bubble Stream */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          transform:
            "translate3d(calc(var(--px, 0px) * -10), calc(var(--py, 0px) * -6 + var(--sy, 0px) * -0.11), 0)",
        }}
      >
        <img
          src="/assets/frutiger/cloud-1.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-cloud pointer-events-none top-4 -left-16 w-[115vw] max-w-none"
          style={{ opacity: 0.44, "--cloud-dur": "38s" } as React.CSSProperties}
        />
        <img
          src="/assets/frutiger/cloud-1.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-cloud pointer-events-none top-[22%] -left-24 hidden w-[92vw] max-w-none sm:block"
          style={{ opacity: 0.36, "--cloud-dur": "50s", animationDelay: "-18s" } as React.CSSProperties}
        />
        <img
          src="/assets/frutiger/flare-1.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-flare pointer-events-none -top-24 -left-24 w-[380px] max-w-none sm:w-[540px]"
          style={{ "--flare-opacity": 0.46, animationDelay: "0s" } as React.CSSProperties}
        />
        <img
          src="/assets/frutiger/flare-2.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-flare pointer-events-none -right-24 -bottom-24 hidden w-[540px] max-w-none sm:block"
          style={{ "--flare-opacity": 0.42, animationDelay: "-9s" } as React.CSSProperties}
        />
        <img
          src="/assets/frutiger/aero-globe.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-bob-slow pointer-events-none absolute top-[18%] right-[6%] hidden w-36 opacity-38 sm:block"
          style={{ animationDelay: "-2.4s" }}
        />
        <img
          src="/assets/frutiger/bubble-stream.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-bob-medium pointer-events-none absolute top-[14%] left-[2%] hidden w-36 opacity-42 sm:block"
          style={{ animationDelay: "-1.2s" }}
        />
      </div>

      {/* Near Plane: Floaty Up-and-Down Charms & Dancers (curated on mobile + full on desktop) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          transform:
            "translate3d(calc(var(--px, 0px) * 14), calc(var(--py, 0px) * 10 + var(--sy, 0px) * -0.2), 0)",
        }}
      >
        <img
          src="/assets/frutiger/airplane.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-plane-glide pointer-events-none top-20 left-0 w-36 opacity-44 sm:w-64 sm:opacity-50"
        />
        <img
          src="/assets/frutiger/balloon.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-bob-slow pointer-events-none absolute top-24 left-4 hidden w-28 opacity-58 sm:block sm:w-36"
          style={{ animationDelay: "-1.5s" }}
        />
        <img
          src="/assets/frutiger/trop-fish.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-fish-swim pointer-events-none bottom-36 left-2 w-28 opacity-36 sm:left-8 sm:w-52 sm:opacity-44"
        />
        <img
          src="/assets/frutiger/sea-friend.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-fish-swim pointer-events-none top-[58%] right-12 hidden w-48 opacity-44 sm:block"
          style={{ animationDelay: "-14s" }}
        />
        <img
          src="/assets/frutiger/green-butterflies.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-bob-medium pointer-events-none absolute top-[36%] right-1 w-24 opacity-44 sm:top-[40%] sm:right-4 sm:w-60 sm:opacity-54"
        />
        <img
          src="/assets/frutiger/crystal-globe.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-bob-medium pointer-events-none absolute top-[24%] left-1 w-16 opacity-40 sm:top-[28%] sm:left-6 sm:w-32 sm:opacity-42"
          style={{ animationDelay: "-4.1s" }}
        />
        <img
          src="/assets/frutiger/glass-sphere.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-bob-slow pointer-events-none absolute top-[68%] right-2 w-14 opacity-46 sm:right-auto sm:left-[4%] sm:w-28"
          style={{ animationDelay: "-2.1s" }}
        />

        {/* Frutiger Aero Dancers */}
        <img
          src="/assets/frutiger/dancer-groove.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-bob-slow pointer-events-none absolute bottom-20 left-1 w-20 opacity-50 sm:bottom-24 sm:left-6 sm:w-36 sm:opacity-68"
        />
        <img
          src="/assets/frutiger/dancer-break.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-bob-medium pointer-events-none absolute top-[22%] right-3 hidden w-28 opacity-48 sm:right-8 sm:block sm:w-36"
          style={{ animationDelay: "-1.8s" }}
        />
        <img
          src="/assets/frutiger/dancer-3d-cheer.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-bob-slow pointer-events-none absolute top-[48%] left-2 hidden w-24 opacity-65 sm:left-5 sm:block sm:w-32"
          style={{ animationDelay: "-3.2s" }}
        />
        <img
          src="/assets/frutiger/dancer-3d-run.png"
          alt=""
          draggable={false}
          decoding="async"
          className="aero-bob-medium pointer-events-none absolute right-4 bottom-44 hidden w-24 opacity-62 sm:right-10 sm:block sm:w-32"
          style={{ animationDelay: "-4.5s" }}
        />
      </div>

      {/* Green Hills & Blooming Daisy Grass Horizon */}
      <img
        src="/assets/frutiger/green-hills.png"
        alt=""
        draggable={false}
        decoding="async"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full object-cover object-bottom opacity-34 sm:h-64 sm:opacity-38"
      />
      <img
        src="/assets/frutiger/daisy-grass.png"
        alt=""
        draggable={false}
        decoding="async"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 w-full object-cover object-bottom opacity-32 sm:block sm:h-36"
      />
    </div>
  );
}
