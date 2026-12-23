import type * as React from "react";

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
    </div>
  );
}
