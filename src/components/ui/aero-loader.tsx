import { cn } from "@/lib/utils";

interface AeroLoaderProps {
  label?: string;
  className?: string;
}

export function AeroLoader({ label = "LOADING...", className }: AeroLoaderProps) {
  return (
    <div className={cn("relative flex flex-col items-center justify-center gap-5", className)}>
      <div className="relative flex size-40 items-center justify-center sm:size-44">
        {/* Expanding Water Ripple Rings */}
        <span
          aria-hidden="true"
          className="aero-ripple-ring absolute inset-3 rounded-full border-2 border-[#7ce8ff]/75"
        />
        <span
          aria-hidden="true"
          className="aero-ripple-ring absolute inset-3 rounded-full border-2 border-[#8df53d]/70"
          style={{ animationDelay: "0.75s" }}
        />

        {/* Orbital Comet Spinner */}
        <svg
          viewBox="0 0 120 120"
          aria-hidden="true"
          className="aero-comet-spin absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="aeroCometGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7ce8ff" stopOpacity="0" />
              <stop offset="45%" stopColor="#20b2e3" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#8df53d" stopOpacity="1" />
            </linearGradient>
          </defs>
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="3"
          />
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="url(#aeroCometGrad)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="175 140"
          />
        </svg>

        {/* Center Glossy Water Drop */}
        <img
          src="/assets/frutiger/water-drop.png"
          alt=""
          draggable={false}
          className="aero-float-bob relative z-10 size-24 object-contain drop-shadow-[0_6px_16px_rgba(14,114,166,0.32)] sm:size-28"
        />
      </div>

      {/* Shimmering Text Loader */}
      <p className="aero-shimmer-text font-display m-0 text-sm tracking-[0.16em] sm:text-base">
        {label}
      </p>
    </div>
  );
}
