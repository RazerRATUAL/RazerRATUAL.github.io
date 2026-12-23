import * as React from "react";
import { cn } from "@/lib/utils";
import {
  generateCornerStuds,
  generateOrganicRadii,
  generateRandomBorderPath,
} from "@/lib/organic-shapes";

export type SquigglyVariant = "wave" | "wobble" | "organic";

const CORNER_ACCENTS: Record<
  SquigglyVariant,
  { tl: string; br: string }
> = {
  wave: {
    tl: "/assets/frutiger/bubble-1.png",
    br: "/assets/frutiger/water-drop.png",
  },
  wobble: {
    tl: "/assets/frutiger/glass-sphere.png",
    br: "/assets/frutiger/bubble-2.png",
  },
  organic: {
    tl: "/assets/frutiger/bubble-3.png",
    br: "/assets/frutiger/flare-1.png",
  },
};

interface SquigglyFrameProps {
  variant?: SquigglyVariant;
  float?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function SquigglyFrame({
  variant = "wave",
  float: _float = true,
  className,
  children,
}: SquigglyFrameProps) {
  const [hovered, setHovered] = React.useState(false);

  const shape = React.useMemo(
    () => ({
      radii: generateOrganicRadii(20, 48),
      path: generateRandomBorderPath(),
      studs: generateCornerStuds(5),
    }),
    [],
  );

  const accents = CORNER_ACCENTS[variant];
  const outerRadius = hovered ? shape.radii.hoverOuter : shape.radii.outer;
  const innerRadius = hovered ? shape.radii.hoverInner : shape.radii.inner;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="aero-window"
      style={{
        borderRadius: outerRadius,
      }}
    >
        <div
          className={cn("aero-window__body", className)}
          style={{ borderRadius: innerRadius }}
        >
          {children}
        </div>

        {/* Procedural Random Wavy Iridescent Border Outline */}
        <svg
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[5px] z-20 h-[calc(100%+10px)] w-[calc(100%+10px)] overflow-visible"
        >
          <path
            d={shape.path}
            fill="none"
            stroke="rgba(124, 232, 255, 0.42)"
            strokeWidth="5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={shape.path}
            fill="none"
            stroke="rgba(255, 255, 255, 0.9)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          {shape.studs.map((stud, idx) => (
            <circle
              key={idx}
              cx={stud.cx}
              cy={stud.cy}
              r={stud.r}
              fill={stud.tint}
              stroke="rgba(255,255,255,0.95)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {/* Playful Floating Corner Ornaments */}
        <img
          src={accents.tl}
          alt=""
          aria-hidden="true"
          className="aero-sway-float pointer-events-none absolute -top-4 -left-3 z-20 hidden size-10 object-contain opacity-85 drop-shadow-[0_6px_14px_rgba(32,108,72,0.28)] sm:block sm:size-12"
        />
        <img
          src={accents.br}
          alt=""
          aria-hidden="true"
          className="aero-sway-float pointer-events-none absolute -right-3 -bottom-4 z-20 hidden size-10 object-contain opacity-85 drop-shadow-[0_6px_14px_rgba(32,108,72,0.28)] sm:block sm:size-12"
          style={{ animationDelay: "-3.8s" }}
        />
      </div>
  );
}

export function SquigglyDivider() {
  return (
    <div
      aria-hidden="true"
      className="h-px w-full"
      style={{
        background:
          "linear-gradient(90deg, transparent 0%, var(--divider-color) 50%, transparent 100%)",
      }}
    />
  );
}
