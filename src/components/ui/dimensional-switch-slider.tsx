// Built using Hyperiux Vault: https://vault.hyperiux.com
"use client";

import * as React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  generateOrganicRadii,
  generateRandomBorderPath,
  type OrganicRadiiPair,
} from "@/lib/organic-shapes";

gsap.registerPlugin(CustomEase);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;

export interface DimensionalSlideItem {
  text: string;
  image?: string;
  artwork?: string;
  accentArtwork?: string;
  artworkAlt?: string;
  gradient?: string;
  glow?: string;
}

type CSSLength = string | number;

interface SlideShape {
  radii: OrganicRadiiPair;
  borderPath: string;
}

const DEFAULT_ITEMS: DimensionalSlideItem[] = [
  {
    text: "Frutiger Buds Lab",
    image: "/assets/frutiger/skybox-1.png",
    artwork: "/assets/frutiger/trop-fish.png",
    accentArtwork: "/assets/frutiger/glass-sphere.png",
    glow: "rgba(118, 232, 92, 0.56)",
    gradient:
      "radial-gradient(circle at 25% 20%, #b8ff4f 0%, #3be06e 38%, #0fa8a8 74%, #08527a 100%)",
  },
];

const DEFAULT_EASE = "cubic-bezier(1, -0.001, 0.159, 0.838)";
const CUBIC_BEZIER_RE =
  /^cubic-bezier\(\s*([^,]+),\s*([^,]+),\s*([^,]+),\s*([^)]+)\)$/;

function resolveEase(ease: string): string {
  const match = ease.match(CUBIC_BEZIER_RE);
  if (!match) return ease;

  const id = `ease-${match.slice(1, 5).join("_").replace(/[^\d.-]/g, "n")}`;
  if (!CustomEase.get(id)) {
    CustomEase.create(id, match.slice(1, 5).join(","));
  }
  return id;
}

function toCssLength(value: CSSLength | undefined) {
  if (value === undefined) return undefined;
  return typeof value === "number" ? `${value}px` : value;
}

const EASE = "power4.inOut";
const DURATION = 0.9;
const TEXT_TRANSLATE_PERCENT = 40;
const TEXT_ROTATE_DEG = 45;
const OUTGOING_DURATION = DURATION * 0.45;
const VERTICAL_TEXT_TRANSLATE_PERCENT = 40;
const VERTICAL_TEXT_ROTATE_DEG = 45;
const VERTICAL_TEXT_ROTATE_REVERSED = true;
const VERTICAL_TEXT_TRANSLATE_REVERSED = true;
const VERTICAL_OUTGOING_DURATION = DURATION * 0.45;
const TEXT_Z = 60;

export interface DimensionalSwitchSliderProps {
  items: DimensionalSlideItem[];
  onIndexChange?: (index: number) => void;
  infinite?: boolean;
  ease?: string;
  textColor?: string;
  cardClassName?: string;
  cardWidth?: CSSLength;
  cardHeight?: CSSLength;
  direction?: "horizontal" | "vertical";
  textSize?: CSSLength;
  cardBorderRadius?: CSSLength;
  autoplay?: boolean;
  autoplayDelay?: number;
  ariaLabel?: string;
}

function StarGlint({ className, delay }: { className: string; delay: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`aero-twinkle pointer-events-none absolute ${className}`}
      style={{ animationDelay: delay }}
    >
      <path
        d="M12 0 Q12 12 24 12 Q12 12 12 24 Q12 12 0 12 Q12 12 12 0 Z"
        fill="rgba(255, 255, 255, 0.92)"
      />
    </svg>
  );
}

function SlideFace({
  item,
  shape,
}: {
  item: DimensionalSlideItem;
  shape: SlideShape;
}) {
  return (
    <div
      className="relative h-full w-full overflow-hidden p-2 sm:p-2.5"
      style={{
        borderRadius: shape.radii.outer,
        background:
          "linear-gradient(180deg, rgba(255, 255, 255, 0.86) 0%, rgba(176, 252, 236, 0.44) 44%, rgba(118, 196, 30, 0.54) 100%)",
        border: "1.5px solid rgba(255, 255, 255, 0.92)",
        boxShadow:
          "0 18px 44px rgba(32, 92, 16, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.98)",
      }}
    >
      <div
        className="relative h-full w-full overflow-hidden"
        style={{
          borderRadius: shape.radii.inner,
          background:
            item.gradient ||
            "radial-gradient(circle at 30% 20%, #b8ff4f 0%, #3be06e 40%, #0fa8a8 78%, #08527a 100%)",
        }}
      >
        {item.image && (
          <img
            src={item.image}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-34 mix-blend-soft-light"
          />
        )}

        <img
          src="/assets/frutiger/flare-1.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 object-contain opacity-65 mix-blend-screen sm:h-64 sm:w-64"
        />

        {/* Soft rising bubble stream shimmer */}
        <img
          src="/assets/frutiger/bubble-stream.png"
          alt=""
          aria-hidden="true"
          className="aero-float-bob pointer-events-none absolute -bottom-4 left-3 h-40 w-24 object-contain opacity-40 mix-blend-screen sm:h-56 sm:w-32"
        />

        {/* Ethereal floating bokeh crystal rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full border border-white/40 bg-white/12 sm:h-36 sm:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-5 left-8 h-12 w-12 rounded-full border border-white/45 bg-white/14 sm:h-16 sm:w-16"
        />

        {/* Twinkling 4-point star glints */}
        <StarGlint className="top-6 right-10 size-4 sm:size-5" delay="0s" />
        <StarGlint className="bottom-8 right-16 size-3 sm:size-4" delay="-1.4s" />
        <StarGlint className="top-12 left-16 size-3.5" delay="-2.6s" />

        {item.artwork && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 sm:p-10">
            <img
              src={item.artwork}
              alt={item.artworkAlt ?? item.text}
              className="aero-float-bob max-h-[78%] max-w-[78%] object-contain drop-shadow-[0_16px_28px_rgba(9,45,25,0.38)]"
            />
          </div>
        )}

        {/* Secondary floating Frutiger accent */}
        {item.accentArtwork && (
          <img
            src={item.accentArtwork}
            alt=""
            aria-hidden="true"
            className="aero-sway-float pointer-events-none absolute right-5 bottom-4 size-14 object-contain opacity-80 drop-shadow-[0_8px_16px_rgba(12,56,42,0.32)] sm:right-7 sm:bottom-5 sm:size-20"
            style={{ animationDelay: "-2.1s" }}
          />
        )}

        {/* Live holographic pearlescent specular glint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-80 mix-blend-screen"
          style={{
            background:
              "radial-gradient(300px circle at var(--mx, 50%) var(--my, 35%), rgba(255, 255, 255, 0.45) 0%, rgba(168, 250, 255, 0.18) 42%, transparent 72%)",
          }}
        />

        {/* Slow diagonal prismatic glass sheen */}
        <div
          aria-hidden="true"
          className="aero-glass-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.34) 50%, transparent 100%)",
          }}
        />

        {/* Glossy Aero upper glass sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-1.5 h-[42%] rounded-[8px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0.46) 0%, rgba(255, 255, 255, 0.06) 100%)",
          }}
        />

        {/* Subtle emerald scrim for crisp 3D title readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(10, 36, 16, 0.44) 0%, rgba(10, 36, 16, 0.14) 55%, transparent 82%)",
          }}
        />
      </div>

      {/* Procedural Random Wavy Iridescent Border Rim */}
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      >
        <path
          d={shape.borderPath}
          fill="none"
          stroke="rgba(168, 250, 255, 0.4)"
          strokeWidth="5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={shape.borderPath}
          fill="none"
          stroke="rgba(255, 255, 255, 0.9)"
          strokeWidth="1.8"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export const DimensionalSwitchSlider = ({
  items,
  onIndexChange,
  infinite = true,
  ease = DEFAULT_EASE,
  textColor = "#ffffff",
  cardClassName = "w-full max-w-[660px] h-[220px] sm:h-[320px] md:h-[370px]",
  cardWidth,
  cardHeight,
  direction = "horizontal",
  textSize = "clamp(1.3rem, 3.3vw, 2.5rem)",
  autoplay = true,
  autoplayDelay = 4200,
  ariaLabel = "Featured projects dimensional slider",
}: DimensionalSwitchSliderProps) => {
  const slides = items && items.length > 0 ? items : DEFAULT_ITEMS;
  const slideCount = slides.length;

  const [auraPulse, setAuraPulse] = useState(false);

  const cardShape = useMemo<SlideShape>(
    () => ({
      radii: generateOrganicRadii(22, 44),
      borderPath: generateRandomBorderPath(),
    }),
    [],
  );

  const isVertical = direction === "vertical";
  const flipAxis = isVertical ? "rotateX" : "rotateY";
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const flipperRef = useRef<HTMLDivElement>(null);
  const prevTextRef = useRef<HTMLDivElement>(null);
  const nextTextRef = useRef<HTMLDivElement>(null);
  const showingNextRef = useRef(false);
  const isAnimatingRef = useRef(false);
  const rotationRef = useRef(0);
  const dragStartXRef = useRef<number | null>(null);
  const tiltXToRef = useRef<((v: number) => gsap.core.Tween) | null>(null);
  const tiltYToRef = useRef<((v: number) => gsap.core.Tween) | null>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const resolvedEase = useMemo(() => resolveEase(ease), [ease]);
  const resolvedCardWidth = toCssLength(cardWidth);
  const resolvedCardHeight = toCssLength(cardHeight);
  const resolvedTextSize = toCssLength(textSize);

  const [frontIndex, setFrontIndex] = useState(0);
  const [backIndex, setBackIndex] = useState(1 % slideCount);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    gsap.set([prevTextRef.current, nextTextRef.current], { z: TEXT_Z });
    return () => {
      gsap.killTweensOf([
        flipperRef.current,
        prevTextRef.current,
        nextTextRef.current,
        tiltRef.current,
      ]);
    };
  }, []);

  useEffect(() => {
    const tiltEl = tiltRef.current;
    if (!tiltEl || prefersReducedMotion()) return;
    tiltXToRef.current = gsap.quickTo(tiltEl, "rotateX", {
      duration: 0.55,
      ease: "power3.out",
    });
    tiltYToRef.current = gsap.quickTo(tiltEl, "rotateY", {
      duration: 0.55,
      ease: "power3.out",
    });
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    gsap.killTweensOf([
      flipperRef.current,
      prevTextRef.current,
      nextTextRef.current,
    ]);

    const wasShowingNext = showingNextRef.current;
    rotationRef.current = wasShowingNext ? 180 : 0;
    gsap.set(flipperRef.current, {
      rotateX: 0,
      rotateY: 0,
      [flipAxis]: rotationRef.current,
    });

    const visibleRef = wasShowingNext ? nextTextRef : prevTextRef;
    const hiddenRef = wasShowingNext ? prevTextRef : nextTextRef;
    gsap.set(visibleRef.current, {
      xPercent: 0,
      yPercent: 0,
      rotateX: 0,
      rotateY: 0,
      opacity: 1,
    });
    gsap.set(hiddenRef.current, {
      xPercent: 0,
      yPercent: 0,
      rotateX: 0,
      rotateY: 0,
      opacity: 0,
    });

    isAnimatingRef.current = false;
  }, [direction, flipAxis]);

  const flipTo = useCallback(
    (dir: "prev" | "next", newIndex: number) => {
      const goingNext = dir === "next";
      if (isAnimatingRef.current || slideCount <= 1) return;
      const wasShowingNext = showingNextRef.current;

      flushSync(() => {
        setCurrentIndex(newIndex);
        if (wasShowingNext) {
          setFrontIndex(newIndex);
        } else {
          setBackIndex(newIndex);
        }
      });

      onIndexChange?.(newIndex);
      setAuraPulse(true);
      window.setTimeout(() => setAuraPulse(false), 450);

      showingNextRef.current = !wasShowingNext;

      const outgoingRef = wasShowingNext ? nextTextRef : prevTextRef;
      const incomingRef = wasShowingNext ? prevTextRef : nextTextRef;
      const flipGoingNext = isVertical ? !goingNext : goingNext;
      rotationRef.current += flipGoingNext ? 180 : -180;
      const rotateValue = rotationRef.current;

      if (prefersReducedMotion()) {
        gsap.set(flipperRef.current, { [flipAxis]: rotateValue });
        gsap.set(outgoingRef.current, {
          xPercent: 0,
          yPercent: 0,
          rotateX: 0,
          rotateY: 0,
          opacity: 0,
        });
        gsap.set(incomingRef.current, {
          xPercent: 0,
          yPercent: 0,
          rotateX: 0,
          rotateY: 0,
          opacity: 1,
        });
        isAnimatingRef.current = false;
        return;
      }

      isAnimatingRef.current = true;

      const tl = gsap.timeline({
        defaults: { duration: DURATION, ease: EASE },
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });

      tl.to(
        flipperRef.current,
        { [flipAxis]: rotateValue, ease: resolvedEase, duration: 0.7 },
        0,
      );

      const textTl = gsap.timeline();

      if (isVertical) {
        const rotateGoingNext = VERTICAL_TEXT_ROTATE_REVERSED
          ? !goingNext
          : goingNext;
        const translateGoingNext = VERTICAL_TEXT_TRANSLATE_REVERSED
          ? !goingNext
          : goingNext;

        const outgoingEndRotate = rotateGoingNext
          ? VERTICAL_TEXT_ROTATE_DEG
          : -VERTICAL_TEXT_ROTATE_DEG;
        const outgoingEndY = translateGoingNext
          ? -VERTICAL_TEXT_TRANSLATE_PERCENT * 2
          : VERTICAL_TEXT_TRANSLATE_PERCENT * 2;
        const incomingStartRotate = rotateGoingNext
          ? -VERTICAL_TEXT_ROTATE_DEG
          : VERTICAL_TEXT_ROTATE_DEG;
        const incomingStartY = translateGoingNext
          ? VERTICAL_TEXT_TRANSLATE_PERCENT * 2
          : -VERTICAL_TEXT_TRANSLATE_PERCENT * 2;

        textTl.to(
          outgoingRef.current,
          {
            yPercent: outgoingEndY,
            rotateX: outgoingEndRotate,
            duration: VERTICAL_OUTGOING_DURATION * 1.5,
            ease: resolvedEase,
          },
          0,
        );
        textTl.to(outgoingRef.current, { opacity: 0, delay: -0.3, duration: 0 });
        textTl.fromTo(
          incomingRef.current,
          { yPercent: incomingStartY, rotateX: incomingStartRotate, opacity: 0 },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            duration: VERTICAL_OUTGOING_DURATION * 1.5,
            ease: resolvedEase,
          },
          0.15,
        );
      } else {
        const outgoingEndRotate = goingNext
          ? TEXT_ROTATE_DEG
          : -TEXT_ROTATE_DEG;
        const outgoingEndX = goingNext
          ? TEXT_TRANSLATE_PERCENT
          : -TEXT_TRANSLATE_PERCENT;
        const incomingStartRotate = goingNext
          ? -TEXT_ROTATE_DEG
          : TEXT_ROTATE_DEG;
        const incomingStartX = goingNext
          ? -TEXT_TRANSLATE_PERCENT
          : TEXT_TRANSLATE_PERCENT;

        textTl.to(
          outgoingRef.current,
          {
            xPercent: outgoingEndX,
            rotateY: outgoingEndRotate,
            duration: OUTGOING_DURATION * 1.5,
            ease: resolvedEase,
          },
          0,
        );
        textTl.to(outgoingRef.current, { opacity: 0, delay: -0.3, duration: 0 });
        textTl.fromTo(
          incomingRef.current,
          { xPercent: incomingStartX, rotateY: incomingStartRotate, opacity: 0 },
          {
            xPercent: 0,
            rotateY: 0,
            opacity: 1,
            duration: OUTGOING_DURATION * 1.5,
            ease: resolvedEase,
          },
          0.15,
        );
      }

      tl.add(textTl, 0);
    },
    [flipAxis, isVertical, onIndexChange, resolvedEase, slideCount],
  );

  const switchTo = useCallback(
    (dir: "prev" | "next") => {
      const goingNext = dir === "next";
      const wasShowingNext = showingNextRef.current;
      const currentVisibleIndex = wasShowingNext ? backIndex : frontIndex;
      const rawIndex = currentVisibleIndex + (goingNext ? 1 : -1);
      const newIndex = infinite
        ? ((rawIndex % slideCount) + slideCount) % slideCount
        : rawIndex;

      if (!infinite && (newIndex < 0 || newIndex >= slideCount)) return;

      flipTo(dir, newIndex);
    },
    [backIndex, flipTo, frontIndex, infinite, slideCount],
  );

  useEffect(() => {
    if (
      !autoplay ||
      autoplayDelay <= 0 ||
      isPaused ||
      !isVisible ||
      slideCount <= 1 ||
      prefersReducedMotion()
    ) {
      return;
    }

    const intervalId = window.setInterval(() => {
      switchTo("next");
    }, autoplayDelay);

    return () => window.clearInterval(intervalId);
  }, [autoplay, autoplayDelay, isPaused, isVisible, slideCount, switchTo]);

  const goToIndex = useCallback(
    (targetIndex: number) => {
      if (targetIndex === currentIndex) return;

      let dir: "prev" | "next";
      if (infinite) {
        const forwardDistance =
          (((targetIndex - currentIndex) % slideCount) + slideCount) %
          slideCount;
        dir = forwardDistance <= slideCount - forwardDistance ? "next" : "prev";
      } else {
        dir = targetIndex > currentIndex ? "next" : "prev";
      }

      flipTo(dir, targetIndex);
    },
    [currentIndex, flipTo, infinite, slideCount],
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      switchTo("prev");
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      switchTo("next");
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || prefersReducedMotion()) return;
    const stageEl = stageRef.current;
    if (!stageEl) return;
    const rect = stageEl.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;

    stageEl.style.setProperty("--mx", `${((nx + 0.5) * 100).toFixed(1)}%`);
    stageEl.style.setProperty("--my", `${((ny + 0.5) * 100).toFixed(1)}%`);

    tiltYToRef.current?.(nx * 14);
    tiltXToRef.current?.(-ny * 10);
  };

  const handleStagePointerLeave = () => {
    const stageEl = stageRef.current;
    if (stageEl) {
      stageEl.style.setProperty("--mx", "50%");
      stageEl.style.setProperty("--my", "35%");
    }
    tiltYToRef.current?.(0);
    tiltXToRef.current?.(0);
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button > 0) return;
    if ((e.target as HTMLElement | null)?.closest("button")) return;
    dragStartXRef.current = e.clientX;
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;

    if (Math.abs(dx) > 40) {
      switchTo(dx < 0 ? "next" : "prev");
    } else if (Math.abs(dx) <= 8) {
      switchTo("next");
    }
  };

  const activeSlide = slides[currentIndex] ?? slides[0];
  const frontSlide = slides[frontIndex] ?? slides[0];
  const backSlide = slides[backIndex] ?? slides[0];
  const activeGlow = activeSlide.glow ?? "rgba(118, 232, 92, 0.56)";

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative flex w-full flex-col items-center justify-center gap-5 px-4 py-7 outline-none sm:gap-7 sm:px-8 sm:py-10"
    >
      {/* 3D Card Stage + Ethereal Back-Aura + Orbiting Cutouts */}
      <div
        ref={stageRef}
        onPointerMove={handleStagePointerMove}
        onPointerLeave={handleStagePointerLeave}
        onPointerDown={handleStagePointerDown}
        onPointerUp={handleStagePointerUp}
        className="relative flex w-full cursor-pointer items-center justify-center touch-pan-y"
      >
        {/* Morphing Audio-Reactive Ethereal Back-Aura (zero-blur radial gradient) */}
        <div
          aria-hidden="true"
          className={`aero-react-glow pointer-events-none absolute top-1/2 left-1/2 h-[96%] w-[94%] max-w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[background,opacity] duration-500 ${
            auraPulse ? "opacity-95" : "opacity-80"
          }`}
          style={{
            background: `radial-gradient(ellipse at center, ${activeGlow} 0%, rgba(168, 248, 255, 0.28) 46%, transparent 72%)`,
          }}
        />

        {/* Orbiting Satellite Cutouts */}
        <img
          src="/assets/frutiger/glass-sphere.png"
          alt=""
          aria-hidden="true"
          className="aero-sway-float pointer-events-none absolute top-6 left-4 z-10 hidden size-14 object-contain opacity-80 drop-shadow-[0_10px_20px_rgba(14,72,96,0.28)] sm:block lg:left-10 lg:size-20"
        />
        <img
          src="/assets/frutiger/bubble-1.png"
          alt=""
          aria-hidden="true"
          className="aero-sway-float pointer-events-none absolute right-6 bottom-6 z-10 hidden size-12 object-contain opacity-85 sm:block lg:right-12 lg:size-16"
          style={{ animationDelay: "-2.7s" }}
        />
        <img
          src="/assets/frutiger/water-drop.png"
          alt=""
          aria-hidden="true"
          className="aero-float-bob pointer-events-none absolute top-10 right-8 z-10 hidden size-11 object-contain opacity-80 sm:block lg:right-16 lg:size-14"
          style={{ animationDelay: "-4.2s" }}
        />

        {/* Soft Elliptical Levitation Shadow beneath the card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 left-1/2 h-10 w-[72%] max-w-[480px] -translate-x-1/2 rounded-full opacity-70 transition-[background] duration-700"
          style={{
            background: `radial-gradient(ellipse at center, ${activeGlow} 0%, rgba(28, 86, 16, 0.18) 52%, transparent 74%)`,
          }}
        />

        {/* Single 3D Perspective Root */}
        <div
          className="relative flex w-full items-center justify-center"
          style={{ perspective: "1100px" }}
        >
                <div
                  ref={tiltRef}
                  className="relative flex w-full items-center justify-center"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div
                    className={`dimensional-card relative ${cardClassName}`}
                    style={{
                      transformStyle: "preserve-3d",
                      ...(resolvedCardWidth ? { width: resolvedCardWidth } : {}),
                      ...(resolvedCardHeight ? { height: resolvedCardHeight } : {}),
                    }}
                  >
                    <div
                      ref={flipperRef}
                      className="relative h-full w-full"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <div
                        className="prev-card-face absolute inset-0 h-full w-full overflow-hidden"
                        style={{
                          borderRadius: cardShape.radii.outer,
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                          transform: isVertical ? "rotateX(0deg)" : "rotateY(0deg)",
                        }}
                      >
                        <SlideFace item={frontSlide} shape={cardShape} />
                      </div>

                      <div
                        className="next-card-face absolute inset-0 h-full w-full overflow-hidden"
                        style={{
                          borderRadius: cardShape.radii.outer,
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                          transform: isVertical ? "rotateX(180deg)" : "rotateY(180deg)",
                        }}
                      >
                        <SlideFace item={backSlide} shape={cardShape} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating 3D Text Overlay (clean sibling inside perspective, no conflicting scale) */}
                <div
                  className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center select-none"
                  style={{
                    perspective: "1000px",
                    fontSize: resolvedTextSize,
                  }}
                >
                  <div
                    ref={prevTextRef}
                    className="prev-text font-display absolute max-w-[90%] px-4 text-center leading-[1.15] font-semibold text-balance"
                    style={{
                      color: textColor,
                      textShadow:
                        "0 4px 22px rgba(8, 34, 12, 0.58), 0 0 28px rgba(178, 252, 255, 0.52)",
                    }}
                  >
                    {frontSlide.text}
                  </div>
                  <div
                    ref={nextTextRef}
                    className="next-text font-display absolute max-w-[90%] px-4 text-center leading-[1.15] font-semibold text-balance opacity-0"
                    style={{
                      color: textColor,
                      textShadow:
                        "0 4px 22px rgba(8, 34, 12, 0.58), 0 0 28px rgba(178, 252, 255, 0.52)",
                    }}
                  >
                    {backSlide.text}
                  </div>
                </div>
              </div>
            </div>

      {/* Controls in normal flow below the card */}
      <div className="z-10 flex flex-col items-center gap-3">
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Project slides"
        >
          {slides.map((item, idx) => (
            <button
              key={item.text}
              type="button"
              role="tab"
              aria-selected={idx === currentIndex}
              onClick={() => goToIndex(idx)}
              aria-label={`Go to ${item.text}`}
              className={`h-2.5 cursor-pointer rounded-full transition-[width,background-color] duration-300 ease-in-out ${
                idx === currentIndex
                  ? "w-7 bg-[#4e960e] shadow-[0_0_12px_rgba(118,196,30,0.68)]"
                  : "w-2.5 bg-[#4e960e]/25 hover:bg-[#4e960e]/50"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => switchTo("prev")}
            aria-label="Previous project"
            disabled={!infinite && currentIndex === 0}
            className="aero-gel-btn size-11 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>

          <span className="text-sm-step min-w-[4.5ch] text-center font-semibold tracking-wider text-[var(--text-muted)] tabular-nums">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(slideCount).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={() => switchTo("next")}
            aria-label="Next project"
            disabled={!infinite && currentIndex === slideCount - 1}
            className="aero-gel-btn size-11 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DimensionalSwitchSlider;
