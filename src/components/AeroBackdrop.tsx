import type * as React from "react";
import { cn } from "@/lib/utils";

interface BubbleSpec {
  src: string;
  left: string;
  size: string;
  riseDur: string;
  riseDelay: string;
  swayDur: string;
  swayDelay: string;
  staticY: string;
  opacity: number;
}

const BUBBLES: BubbleSpec[] = [
  { src: "/assets/frutiger/bubble-2.png", left: "4%", size: "150px", riseDur: "29s", riseDelay: "-11s", swayDur: "8.4s", swayDelay: "-1.5s", staticY: "18vh", opacity: 0.45 },
  { src: "/assets/frutiger/bubble-3.png", left: "34%", size: "190px", riseDur: "32s", riseDelay: "-23s", swayDur: "9.1s", swayDelay: "-2.8s", staticY: "48vh", opacity: 0.42 },
  { src: "/assets/frutiger/bubble-1.png", left: "64%", size: "160px", riseDur: "27s", riseDelay: "-17s", swayDur: "7.8s", swayDelay: "-0.9s", staticY: "26vh", opacity: 0.48 },
  { src: "/assets/frutiger/bubble-2.png", left: "84%", size: "168px", riseDur: "30s", riseDelay: "-6s", swayDur: "8.6s", swayDelay: "-3.4s", staticY: "64vh", opacity: 0.44 },

  { src: "/assets/frutiger/bubble-1.png", left: "12%", size: "96px", riseDur: "22s", riseDelay: "-8s", swayDur: "6.6s", swayDelay: "-1.2s", staticY: "34vh", opacity: 0.6 },
  { src: "/assets/frutiger/bubble-3.png", left: "24%", size: "84px", riseDur: "20s", riseDelay: "-15s", swayDur: "6.1s", swayDelay: "-2.3s", staticY: "68vh", opacity: 0.56 },
  { src: "/assets/frutiger/bubble-2.png", left: "44%", size: "78px", riseDur: "19s", riseDelay: "-5s", swayDur: "5.8s", swayDelay: "-3.1s", staticY: "74vh", opacity: 0.54 },
  { src: "/assets/frutiger/bubble-1.png", left: "54%", size: "112px", riseDur: "24s", riseDelay: "-19s", swayDur: "6.9s", swayDelay: "-1.7s", staticY: "20vh", opacity: 0.58 },
  { src: "/assets/frutiger/bubble-3.png", left: "73%", size: "90px", riseDur: "21s", riseDelay: "-12s", swayDur: "6.4s", swayDelay: "-4.0s", staticY: "52vh", opacity: 0.58 },
  { src: "/assets/frutiger/bubble-1.png", left: "90%", size: "96px", riseDur: "22s", riseDelay: "-14s", swayDur: "6.7s", swayDelay: "-2.1s", staticY: "16vh", opacity: 0.56 },

  { src: "/assets/frutiger/bubble-3.png", left: "8%", size: "34px", riseDur: "13s", riseDelay: "-2s", swayDur: "4.1s", swayDelay: "-0.6s", staticY: "55vh", opacity: 0.7 },
  { src: "/assets/frutiger/bubble-1.png", left: "18%", size: "40px", riseDur: "15s", riseDelay: "-10s", swayDur: "4.6s", swayDelay: "-1.9s", staticY: "14vh", opacity: 0.68 },
  { src: "/assets/frutiger/bubble-2.png", left: "28%", size: "28px", riseDur: "12s", riseDelay: "-6s", swayDur: "3.8s", swayDelay: "-1.1s", staticY: "82vh", opacity: 0.72 },
  { src: "/assets/frutiger/bubble-3.png", left: "48%", size: "32px", riseDur: "12.5s", riseDelay: "-4s", swayDur: "3.9s", swayDelay: "-0.7s", staticY: "60vh", opacity: 0.7 },
  { src: "/assets/frutiger/bubble-2.png", left: "58%", size: "44px", riseDur: "15.5s", riseDelay: "-13s", swayDur: "4.8s", swayDelay: "-2.9s", staticY: "42vh", opacity: 0.66 },
  { src: "/assets/frutiger/bubble-1.png", left: "77%", size: "38px", riseDur: "14s", riseDelay: "-1s", swayDur: "4.3s", swayDelay: "-2.0s", staticY: "22vh", opacity: 0.7 },
  { src: "/assets/frutiger/bubble-2.png", left: "88%", size: "40px", riseDur: "15s", riseDelay: "-11s", swayDur: "4.5s", swayDelay: "-0.4s", staticY: "46vh", opacity: 0.72 },
];

export function AeroBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Sunlit Skybox Horizon */}
      <img
        src="/assets/frutiger/skybox-1.png"
        alt=""
        draggable={false}
        className="aero-skybox pointer-events-none absolute inset-x-0 top-0 h-56 w-full object-cover sm:h-96"
        style={{
          maskImage: "linear-gradient(180deg, rgba(0,0,0,0.48) 0%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0.48) 0%, transparent 100%)",
        }}
      />

      {/* Sweeping Light Ribbons */}
      <div className="aero-ribbon aero-ribbon-1 pointer-events-none" />
      <div className="aero-ribbon aero-ribbon-2 pointer-events-none hidden sm:block" />

      {/* Optical Flares */}
      <img
        src="/assets/frutiger/flare-1.png"
        alt=""
        draggable={false}
        className="aero-flare pointer-events-none -top-24 -left-24 w-[380px] max-w-none sm:w-[520px]"
        style={{ "--flare-opacity": 0.48, animationDelay: "0s" } as React.CSSProperties}
      />
      <img
        src="/assets/frutiger/flare-2.png"
        alt=""
        draggable={false}
        className="aero-flare pointer-events-none -right-24 -bottom-24 hidden w-[540px] max-w-none sm:block"
        style={{ "--flare-opacity": 0.45, animationDelay: "-9s" } as React.CSSProperties}
      />

      {/* Drifting Clouds */}
      <img
        src="/assets/frutiger/cloud-1.png"
        alt=""
        draggable={false}
        className="aero-cloud pointer-events-none top-4 -left-16 w-[115vw] max-w-none"
        style={{ opacity: 0.42, "--cloud-dur": "38s" } as React.CSSProperties}
      />
      <img
        src="/assets/frutiger/cloud-1.png"
        alt=""
        draggable={false}
        className="aero-cloud pointer-events-none top-[22%] -left-24 hidden w-[92vw] max-w-none sm:block"
        style={{ opacity: 0.34, "--cloud-dur": "50s", animationDelay: "-18s" } as React.CSSProperties}
      />

      {/* Moving Frutiger Aero Photos & Cutouts */}
      <img
        src="/assets/frutiger/airplane.png"
        alt=""
        draggable={false}
        className="aero-plane-glide pointer-events-none top-20 left-0 w-36 opacity-42 sm:w-64 sm:opacity-48"
      />
      <img
        src="/assets/frutiger/balloon.png"
        alt=""
        draggable={false}
        className="aero-float-bob pointer-events-none top-24 left-4 hidden w-28 opacity-55 sm:block sm:w-36"
        style={{ animationDelay: "-1.5s" }}
      />
      <img
        src="/assets/frutiger/trop-fish.png"
        alt=""
        draggable={false}
        className="aero-fish-swim pointer-events-none bottom-36 left-4 w-36 opacity-38 sm:left-8 sm:w-56 sm:opacity-42"
      />
      <img
        src="/assets/frutiger/sea-friend.png"
        alt=""
        draggable={false}
        className="aero-fish-swim pointer-events-none top-[58%] right-12 hidden w-48 opacity-42 sm:block"
        style={{ animationDelay: "-14s" }}
      />
      <img
        src="/assets/frutiger/green-butterflies.png"
        alt=""
        draggable={false}
        className="aero-float-bob pointer-events-none top-[40%] right-2 w-36 opacity-44 sm:right-4 sm:w-64 sm:opacity-52"
      />
      <img
        src="/assets/frutiger/ladybugs.png"
        alt=""
        draggable={false}
        className="aero-float-bob pointer-events-none bottom-52 left-4 hidden w-52 opacity-45 sm:block"
        style={{ animationDelay: "-3.4s" }}
      />
      <img
        src="/assets/frutiger/crystal-globe.png"
        alt=""
        draggable={false}
        className="aero-float-bob pointer-events-none top-[28%] left-6 hidden w-32 opacity-40 sm:block"
        style={{ animationDelay: "-4.1s" }}
      />

      {/* Green Hills Horizon */}
      <img
        src="/assets/frutiger/green-hills.png"
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full object-cover object-bottom opacity-32 sm:h-64 sm:opacity-35"
      />

      {/* Rising Crystal Bubbles */}
      {BUBBLES.map((b, idx) => (
        <div
          key={`${b.left}-${idx}`}
          className={cn("aero-bubble-rise", idx % 2 === 1 && "hidden sm:block")}
          style={
            {
              left: b.left,
              width: b.size,
              height: b.size,
              "--rise-dur": b.riseDur,
              "--rise-delay": b.riseDelay,
              "--static-y": b.staticY,
            } as React.CSSProperties
          }
        >
          <img
            src={b.src}
            alt=""
            draggable={false}
            className="aero-bubble-sway h-full w-full object-contain"
            style={
              {
                opacity: b.opacity,
                "--sway-dur": b.swayDur,
                "--sway-delay": b.swayDelay,
              } as React.CSSProperties
            }
          />
        </div>
      ))}
    </div>
  );
}
