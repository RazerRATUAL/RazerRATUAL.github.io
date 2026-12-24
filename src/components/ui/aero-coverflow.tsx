import * as React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { generateOrganicRadii } from "@/lib/organic-shapes";

export interface AeroCoverflowProps {
  projects: ProjectItem[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  onSelectProject: (project: ProjectItem) => void;
  autoplay?: boolean;
  autoplayDelay?: number;
  paused?: boolean;
}

function getCircularOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function AeroCoverflow({
  projects,
  activeIndex,
  onIndexChange,
  onSelectProject,
  autoplay = true,
  autoplayDelay = 4500,
  paused = false,
}: AeroCoverflowProps) {
  const count = projects.length;
  const rootRef = React.useRef<HTMLDivElement>(null);

  const [isDesktop, setIsDesktop] = React.useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 640px)").matches : true,
  );
  const [isHovering, setIsHovering] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(true);
  const [dragX, setDragX] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);

  const dragRef = React.useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    mode: "undecided" | "horizontal" | "vertical";
    moved: boolean;
  } | null>(null);

  const cardRadii = React.useMemo(
    () => projects.map(() => generateOrganicRadii(20, 40)),
    [projects.length],
  );

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  React.useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const goPrev = React.useCallback(() => {
    if (count <= 1) return;
    onIndexChange((activeIndex - 1 + count) % count);
  }, [activeIndex, count, onIndexChange]);

  const goNext = React.useCallback(() => {
    if (count <= 1) return;
    onIndexChange((activeIndex + 1) % count);
  }, [activeIndex, count, onIndexChange]);

  React.useEffect(() => {
    if (!autoplay || paused || isHovering || isDragging || !isVisible || count <= 1) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      onIndexChange((activeIndex + 1) % count);
    }, autoplayDelay);
    return () => window.clearInterval(id);
  }, [activeIndex, autoplay, autoplayDelay, count, isDragging, isHovering, isVisible, onIndexChange, paused]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button > 0) return;
    if ((e.target as HTMLElement | null)?.closest("button")) return;
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      mode: "undecided",
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragRef.current;
    if (!st || st.pointerId !== e.pointerId) return;

    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;

    if (st.mode === "undecided") {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        st.mode = "horizontal";
        st.moved = true;
        setIsDragging(true);
      } else if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        st.mode = "vertical";
        dragRef.current = null;
        setIsDragging(false);
        setDragX(0);
        return;
      }
    }

    if (st.mode === "horizontal") {
      setDragX(Math.max(-160, Math.min(160, dx)));
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const st = dragRef.current;
    if (!st || st.pointerId !== e.pointerId) return;
    dragRef.current = null;

    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    setIsDragging(false);
    setDragX(0);

    if (cancelled) return;

    if (st.mode === "horizontal" && Math.abs(dx) > 40) {
      if (dx < 0) goNext();
      else goPrev();
      return;
    }

    // Clean tap on a card
    if (Math.abs(dx) <= 8 && Math.abs(dy) <= 8) {
      const cardEl = (e.target as HTMLElement | null)?.closest("[data-coverflow-idx]");
      if (cardEl) {
        const idx = Number(cardEl.getAttribute("data-coverflow-idx"));
        if (Number.isInteger(idx) && projects[idx]) {
          if (idx === activeIndex) {
            onSelectProject(projects[idx]);
          } else {
            onIndexChange(idx);
          }
        }
      }
    }
  };

  const activeProject = projects[activeIndex] ?? projects[0];
  const peekX = isDesktop ? 56 : 40;
  const dragTilt = Math.max(-10, Math.min(10, dragX * 0.06));

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects coverflow"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocusCapture={() => setIsHovering(true)}
      onBlurCapture={() => setIsHovering(false)}
      className="relative flex w-full flex-col items-center gap-5 px-2 py-6 outline-none sm:gap-6 sm:px-6 sm:py-8"
    >
      {/* 3D Coverflow Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishDrag(e, false)}
        onPointerCancel={(e) => finishDrag(e, true)}
        className="relative flex h-[250px] w-full items-center justify-center overflow-hidden touch-pan-y select-none sm:h-[330px] md:h-[370px]"
        style={{ perspective: "1200px" }}
      >
        {/* Zero-blur Morphing Back-Aura */}
        <div
          aria-hidden="true"
          className="aero-react-glow pointer-events-none absolute top-1/2 left-1/2 h-[92%] w-[88%] max-w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[background,opacity] duration-500"
          style={{
            background: `radial-gradient(ellipse at center, ${activeProject.visual.glow} 0%, rgba(168, 248, 255, 0.25) 48%, transparent 74%)`,
          }}
        />

        {projects.map((project, idx) => {
          const offset = getCircularOffset(idx, activeIndex, count);
          const isCenter = offset === 0;
          const isSide = Math.abs(offset) === 1;
          const radii = cardRadii[idx] ?? cardRadii[0];

          let transform = "";
          let zIndex = 10;
          let opacity = 0;

          if (isCenter) {
            transform = `translate3d(${dragX}px, 0px, 0px) scale(1) rotateY(${dragTilt}deg)`;
            zIndex = 30;
            opacity = 1;
          } else if (isSide) {
            const xPct = offset < 0 ? -peekX : peekX;
            const rot = offset < 0 ? 18 : -18;
            transform = `translate3d(calc(${xPct}% + ${(dragX * 0.65).toFixed(1)}px), 8px, 0px) scale(0.84) rotateY(${rot}deg)`;
            zIndex = 20;
            opacity = 0.78;
          } else {
            const xPct = offset < 0 ? -90 : 90;
            transform = `translate3d(${xPct}%, 16px, 0px) scale(0.68)`;
            zIndex = 10;
            opacity = 0;
          }

          return (
            <div
              key={project.id}
              data-coverflow-idx={idx}
              aria-hidden={!isCenter && !isSide}
              className={`absolute h-[225px] w-[78%] max-w-[540px] cursor-pointer sm:h-[305px] md:h-[345px] ${
                isDragging ? "" : "transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              }`}
              style={{
                transform,
                zIndex,
                opacity,
                pointerEvents: isCenter || isSide ? "auto" : "none",
              }}
            >
              {/* Light-Green Windows Aero Glass Card Shell */}
              <div
                className="relative h-full w-full p-2 sm:p-2.5"
                style={{
                  borderRadius: radii.outer,
                  background:
                    "linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(182, 252, 232, 0.48) 44%, rgba(118, 196, 30, 0.56) 100%)",
                  border: "1.5px solid rgba(255, 255, 255, 0.92)",
                  boxShadow: isCenter
                    ? "0 20px 44px rgba(28, 92, 16, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.98)"
                    : "0 12px 26px rgba(28, 92, 16, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.88)",
                }}
              >
                <div
                  className="relative h-full w-full overflow-hidden"
                  style={{
                    borderRadius: radii.inner,
                    background: project.visual.gradient,
                  }}
                >
                  {project.visual.screenshot ? (
                    <>
                      <img
                        src={project.visual.screenshot}
                        alt={`${project.title} preview`}
                        draggable={false}
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
                      />
                      {project.visual.accentArtwork && (
                        <img
                          src={project.visual.accentArtwork}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="aero-bob-slow pointer-events-none absolute top-3 right-3 size-10 object-contain opacity-85 drop-shadow-[0_6px_12px_rgba(9,45,25,0.28)] sm:size-12"
                          style={{ animationDelay: "-2.2s" }}
                        />
                      )}
                    </>
                  ) : (
                    <>
                      <img
                        src={project.visual.image}
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-32 mix-blend-soft-light"
                      />

                      <img
                        src="/assets/frutiger/flare-1.png"
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 object-contain opacity-60 mix-blend-screen sm:h-56 sm:w-56"
                      />

                      {/* Gently Bobbing Hero Artwork */}
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 sm:p-9">
                        <img
                          src={project.visual.artwork}
                          alt={project.visual.artworkAlt}
                          draggable={false}
                          className="aero-bob-medium max-h-[76%] max-w-[76%] object-contain drop-shadow-[0_14px_24px_rgba(9,45,25,0.36)]"
                        />
                      </div>

                      {project.visual.accentArtwork && (
                        <img
                          src={project.visual.accentArtwork}
                          alt=""
                          aria-hidden="true"
                          draggable={false}
                          className="aero-bob-slow pointer-events-none absolute right-4 bottom-3 size-11 object-contain opacity-80 sm:right-6 sm:bottom-4 sm:size-16"
                          style={{ animationDelay: "-2.2s" }}
                        />
                      )}
                    </>
                  )}

                  {/* Glossy Upper Aero Glass Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2 top-1.5 h-[42%] rounded-[8px]"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0.04) 100%)",
                    }}
                  />

                  {/* Readability Scrim & Title */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: project.visual.screenshot
                        ? "linear-gradient(180deg, rgba(8, 34, 12, 0.04) 0%, rgba(8, 34, 12, 0.14) 56%, rgba(8, 34, 12, 0.84) 100%)"
                        : "linear-gradient(180deg, rgba(8, 34, 12, 0.14) 0%, rgba(8, 34, 12, 0.36) 55%, rgba(8, 34, 12, 0.62) 100%)",
                    }}
                  />

                  <div className="pointer-events-none absolute inset-x-4 bottom-3.5 z-10 flex items-end justify-between gap-2 sm:inset-x-6 sm:bottom-5">
                    <span
                      className="font-display text-base font-bold text-white sm:text-2xl"
                      style={{ textShadow: "0 2px 14px rgba(6, 28, 10, 0.68)" }}
                    >
                      {project.title}
                    </span>
                    {isCenter && (
                      <span className="rounded-full border border-white/70 bg-white/25 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        See more details
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Symmetrical All-Green Controls */}
      <div className="z-10 flex flex-col items-center gap-3">
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Project slides"
        >
          {projects.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              onClick={() => onIndexChange(idx)}
              aria-label={`Go to ${item.title}`}
              className={`h-2.5 cursor-pointer rounded-full transition-[width,background-color] duration-300 ease-in-out ${
                idx === activeIndex
                  ? "w-7 bg-[#4e960e] shadow-[0_0_12px_rgba(118,196,30,0.68)]"
                  : "w-2.5 bg-[#4e960e]/25 hover:bg-[#4e960e]/50"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="aero-gel-btn size-11"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>

          <span className="text-sm-step min-w-[4.5ch] text-center font-semibold tracking-wider text-[var(--text-muted)] tabular-nums">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="aero-gel-btn size-11"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
