import * as React from "react";
import { cn } from "@/lib/utils";

export type SquigglyVariant = "wave" | "wobble" | "organic";

interface SquigglyFrameProps {
  variant?: SquigglyVariant;
  className?: string;
  children: React.ReactNode;
}

const NORMALIZED_PATHS: Record<SquigglyVariant, string> = {
  wave: "M 0.016,0.03 C 0.13,0.008 0.24,0.045 0.36,0.022 C 0.48,0.006 0.61,0.042 0.73,0.02 C 0.845,0.006 0.93,0.038 0.986,0.028 C 0.994,0.23 0.983,0.46 0.992,0.69 C 0.996,0.82 0.986,0.93 0.984,0.97 C 0.86,0.99 0.745,0.955 0.62,0.98 C 0.495,0.994 0.375,0.955 0.25,0.98 C 0.14,0.994 0.058,0.958 0.016,0.968 C 0.006,0.76 0.018,0.54 0.008,0.31 C 0.004,0.17 0.012,0.075 0.016,0.03 Z",
  wobble: "M 0.014,0.024 C 0.11,0.009 0.215,0.034 0.335,0.017 C 0.455,0.006 0.585,0.032 0.705,0.013 C 0.825,0.006 0.92,0.028 0.986,0.022 C 0.993,0.26 0.98,0.49 0.99,0.725 C 0.995,0.855 0.984,0.95 0.985,0.975 C 0.875,0.962 0.755,0.992 0.635,0.972 C 0.51,0.958 0.385,0.99 0.265,0.97 C 0.155,0.96 0.068,0.99 0.014,0.972 C 0.008,0.74 0.02,0.5 0.01,0.275 C 0.005,0.15 0.015,0.055 0.014,0.024 Z",
  organic: "M 0.016,0.009 C 0.145,0.017 0.265,0.004 0.395,0.012 C 0.525,0.019 0.645,0.005 0.775,0.013 C 0.875,0.018 0.945,0.007 0.984,0.015 C 0.992,0.275 0.984,0.525 0.992,0.75 C 0.996,0.87 0.982,0.965 0.98,0.986 C 0.85,0.995 0.72,0.978 0.59,0.99 C 0.46,0.997 0.33,0.979 0.2,0.991 C 0.105,0.996 0.045,0.981 0.016,0.987 C 0.009,0.725 0.017,0.488 0.008,0.262 C 0.005,0.135 0.012,0.03 0.016,0.009 Z",
};

export function SquigglyFrame({
  variant = "wave",
  className,
  children,
}: SquigglyFrameProps) {
  const rawId = React.useId();
  const clipId = `squiggly-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const d = NORMALIZED_PATHS[variant];

  return (
    <div className="relative drop-shadow-[0_0_16px_rgba(166,255,110,0.48)] sm:drop-shadow-[0_0_24px_rgba(166,255,110,0.58)] sm:drop-shadow-[0_12px_28px_rgba(88,166,20,0.28)]">
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={d} />
          </clipPath>
        </defs>
      </svg>

      <div
        className={cn(
          "relative bg-gradient-to-b from-white/74 via-white/58 to-[#edf9cf]/62 shadow-[inset_0_2px_0_rgba(255,255,255,0.92)] backdrop-blur-md backdrop-saturate-150",
          className
        )}
        style={{ clipPath: `url(#${clipId})` }}
      >
        {children}
      </div>

      <svg
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
      >
        <path
          d={d}
          fill="none"
          stroke="rgba(156, 247, 94, 0.52)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={d}
          fill="none"
          stroke="rgba(255,255,255,0.96)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={d}
          fill="none"
          stroke="#58a614"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export function SquigglyDivider() {
  return (
    <svg
      viewBox="0 0 1000 16"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="block h-3 w-full"
    >
      <path
        d="M 0,8 C 65,2 130,14 195,8 C 260,2 325,14 390,8 C 455,2 520,14 585,8 C 650,2 715,14 780,8 C 845,2 910,14 1000,8"
        fill="none"
        stroke="rgba(88, 166, 20, 0.34)"
        strokeWidth="1.6"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
