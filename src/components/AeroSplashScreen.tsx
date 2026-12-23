import * as React from "react";
import { AeroLoader } from "@/components/ui/aero-loader";

const WAVE_BUBBLES = [
  { src: "/assets/frutiger/bubble-1.png", cls: "top-6 left-[8%] size-20 opacity-85" },
  { src: "/assets/frutiger/bubble-2.png", cls: "top-16 right-[12%] size-28 opacity-80" },
  { src: "/assets/frutiger/bubble-3.png", cls: "top-[38%] left-[18%] size-24 opacity-85" },
  { src: "/assets/frutiger/bubble-1.png", cls: "top-[44%] right-[20%] size-32 opacity-75" },
  { src: "/assets/frutiger/bubble-2.png", cls: "bottom-24 left-[32%] size-20 opacity-85" },
  { src: "/assets/frutiger/bubble-3.png", cls: "bottom-16 right-[28%] size-24 opacity-80" },
  { src: "/assets/frutiger/bubble-1.png", cls: "top-[24%] left-[52%] size-16 opacity-90" },
  { src: "/assets/frutiger/bubble-2.png", cls: "bottom-32 left-[62%] size-14 opacity-85" },
];

export function AeroSplashScreen() {
  const [washing, setWashing] = React.useState(false);
  const [backdropCleared, setBackdropCleared] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);

  React.useEffect(() => {
    if (dismissed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [dismissed]);

  React.useEffect(() => {
    if (dismissed) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      const t1 = window.setTimeout(() => setBackdropCleared(true), 350);
      const t2 = window.setTimeout(() => setDismissed(true), 700);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    let startTimer = 0;
    let swapTimer = 0;
    let doneTimer = 0;
    let started = false;

    const triggerWash = () => {
      if (started) return;
      started = true;
      startTimer = window.setTimeout(() => {
        setWashing(true);
        // Right when the 3-layer liquid wall covers 100% of the screen, swap out the loading backdrop underneath
        swapTimer = window.setTimeout(() => setBackdropCleared(true), 820);
        doneTimer = window.setTimeout(() => setDismissed(true), 2200);
      }, 1500);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(triggerWash);
    } else {
      triggerWash();
    }

    const safetyTimer = window.setTimeout(triggerWash, 2200);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(swapTimer);
      window.clearTimeout(doneTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden select-none"
    >
      {/* Loading Backdrop (z-10 so the z-30 water wave cleanly engulfs the droplet & loader) */}
      {!backdropCleared && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center"
          style={{
            background:
              "radial-gradient(960px 580px at 20% 10%, rgba(255,255,255,0.84), transparent 62%), radial-gradient(840px 540px at 85% 18%, rgba(166,255,110,0.46), transparent 64%), linear-gradient(180deg, #f3fcd8 0%, #c9f07e 48%, #7cc428 100%)",
          }}
        >
          <div
            className="transition-[opacity,transform] duration-500 ease-out"
            style={{
              opacity: washing ? 0 : 1,
              transform: washing ? "scale(0.84) translateY(16px)" : "scale(1) translateY(0)",
            }}
          >
            <AeroLoader label="LOADING..." />
          </div>
        </div>
      )}

      {/* Expressive 3-Layer Frutiger Aero Water Surge (z-30) */}
      {washing && (
        <div
          aria-hidden="true"
          className="aero-water-sheet-wash pointer-events-none absolute inset-x-0 top-0 z-30 h-[150dvh] w-full"
        >
          {/* Top Triple-Wave Crest + Foam Splashes */}
          <div className="relative h-36 w-full overflow-visible sm:h-44">
            <img
              src="/assets/frutiger/water-fountain.png"
              alt=""
              draggable={false}
              className="pointer-events-none absolute -top-16 left-1/2 h-44 w-auto -translate-x-1/2 object-contain opacity-90 sm:-top-20 sm:h-56"
            />
            <img
              src="/assets/frutiger/water-splash.png"
              alt=""
              draggable={false}
              className="pointer-events-none absolute -top-10 left-0 h-32 w-[55%] object-cover opacity-90 sm:-top-14 sm:h-40"
            />
            <img
              src="/assets/frutiger/water-splash.png"
              alt=""
              draggable={false}
              className="pointer-events-none absolute -top-10 right-0 h-32 w-[55%] -scale-x-100 object-cover opacity-90 sm:-top-14 sm:h-40"
            />

            {/* Back Lime-Mint Wave */}
            <svg
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              className="aero-wave-slosh-alt absolute inset-0 h-full w-[110%] -ml-[5%]"
            >
              <path
                d="M0,74 C150,12 310,118 470,48 C630,-10 790,110 960,42 C1070,4 1140,48 1200,74 L1200,140 L0,140 Z"
                fill="rgba(141, 245, 61, 0.72)"
              />
            </svg>

            {/* Mid Emerald-Aqua Wave */}
            <svg
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              className="aero-wave-slosh absolute inset-0 h-full w-[110%] -ml-[5%]"
            >
              <path
                d="M0,86 C180,22 340,124 520,56 C700,-4 860,116 1020,52 C1110,18 1160,54 1200,86 L1200,140 L0,140 Z"
                fill="rgba(32, 178, 227, 0.84)"
              />
            </svg>

            {/* Front Glossy Cyan Crest with White Rim */}
            <svg
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              className="aero-wave-slosh-alt relative h-full w-[110%] -ml-[5%]"
            >
              <path
                d="M0,96 C170,38 330,130 500,68 C670,8 830,122 1000,64 C1100,32 1155,66 1200,96 L1200,140 L0,140 Z"
                fill="#7ce8ff"
              />
              <path
                d="M0,96 C170,38 330,130 500,68 C670,8 830,122 1000,64 C1100,32 1155,66 1200,96"
                fill="none"
                stroke="rgba(255,255,255,0.95)"
                strokeWidth="5.5"
              />
            </svg>
          </div>

          {/* Translucent Glassy Liquid Body with Caustics, Fish & Crystal Bubbles */}
          <div
            className="relative h-[calc(100%-18rem)] w-full overflow-hidden backdrop-blur-[10px] backdrop-saturate-150 sm:h-[calc(100%-22rem)]"
            style={{
              background:
                "linear-gradient(180deg, rgba(124,232,255,0.96) 0%, rgba(32,178,227,0.94) 30%, rgba(20,176,148,0.92) 68%, rgba(110,224,72,0.94) 100%)",
            }}
          >
            {/* Caustic Light Sweep */}
            <div
              className="aero-caustic-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-45"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.7) 50%, transparent 100%)",
              }}
            />

            <img
              src="/assets/frutiger/water-droplets.png"
              alt=""
              draggable={false}
              className="pointer-events-none h-full w-full object-cover opacity-40 mix-blend-screen"
            />

            {/* Swimming Tropical Fish & Sea Friend Inside the Wave */}
            <img
              src="/assets/frutiger/trop-fish.png"
              alt=""
              draggable={false}
              className="pointer-events-none absolute top-[26%] left-[10%] w-40 opacity-85 drop-shadow-[0_8px_18px_rgba(0,0,0,0.2)] sm:w-56"
            />
            <img
              src="/assets/frutiger/sea-friend.png"
              alt=""
              draggable={false}
              className="pointer-events-none absolute bottom-[22%] right-[12%] w-36 opacity-85 drop-shadow-[0_8px_18px_rgba(0,0,0,0.2)] sm:w-52"
            />

            {/* Crystal Bubbles Tumbling Through the Surge */}
            {WAVE_BUBBLES.map((b, i) => (
              <img
                key={i}
                src={b.src}
                alt=""
                draggable={false}
                className={`pointer-events-none absolute object-contain ${b.cls}`}
              />
            ))}
          </div>

          {/* Bottom Triple-Wave Retreating Edge (Reveals the Live Site Cleanly) */}
          <div className="relative h-36 w-full overflow-visible sm:h-44">
            <svg
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              className="aero-wave-slosh-alt absolute inset-0 h-full w-[110%] -ml-[5%]"
            >
              <path
                d="M0,0 L1200,0 L1200,64 C1040,126 880,18 720,82 C560,142 400,22 240,86 C120,124 50,90 0,64 Z"
                fill="rgba(141, 245, 61, 0.72)"
              />
            </svg>
            <svg
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              className="aero-wave-slosh relative h-full w-[110%] -ml-[5%]"
            >
              <path
                d="M0,0 L1200,0 L1200,48 C1050,108 890,8 730,66 C570,122 410,12 250,70 C130,108 55,74 0,48 Z"
                fill="#6ee048"
              />
              <path
                d="M0,48 C55,74 130,108 250,70 C410,12 570,122 730,66 C890,8 1050,108 1200,48"
                fill="none"
                stroke="rgba(255,255,255,0.92)"
                strokeWidth="5"
              />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
