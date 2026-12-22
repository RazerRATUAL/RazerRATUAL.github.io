import * as React from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { WarpCarousel } from "@/components/ui/warp-carousel";
import { SquigglyFrame, SquigglyDivider } from "@/components/SquigglyFrame";
import { ScrollZoom } from "@/components/ScrollZoom";
import { SHOWCASE_PROJECTS } from "@/data/projects";

export function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [visualIndex, setVisualIndex] = React.useState(0);
  const cards = React.useMemo(() => SHOWCASE_PROJECTS.map((item) => item.card), []);
  const activeProject = SHOWCASE_PROJECTS[visualIndex] ?? SHOWCASE_PROJECTS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SHOWCASE_PROJECTS.length) % SHOWCASE_PROJECTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_PROJECTS.length);
  };

  return (
    <section id="showcase" aria-labelledby="showcase-title" className="pt-4 pb-10 sm:pt-8 sm:pb-16">
      <ScrollZoom className="mx-auto max-w-[1120px] px-3 sm:px-6">
        <div className="mb-4 sm:mb-5">
          <h2 id="showcase-title" className="text-heading-step mb-2 text-balance text-[var(--text-primary)]">
            Project showcase
          </h2>
          <p className="text-body-step max-w-[60ch] text-pretty text-[var(--text-muted)]">
            Drag, click, or use the arrow controls to spin through featured builds.
          </p>
        </div>

        <SquigglyFrame variant="wobble">
          <div className="h-[290px] w-full sm:h-[400px] md:h-[460px]">
            <WarpCarousel
              cards={cards}
              index={activeIndex}
              onIndexChange={setActiveIndex}
              onVisualIndexChange={setVisualIndex}
              autoplay
              interval={4.8}
              step={1}
              background="#e3f4b2"
              font='"Plus Jakarta Sans", system-ui, -apple-system, sans-serif'
              ariaLabel="Featured projects warp carousel"
              style={{ width: "100%", height: "100%" }}
            />
          </div>

          <SquigglyDivider />

          <div className="flex flex-col gap-5 px-5 py-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-10 sm:py-8 lg:px-12 lg:py-9">
            <div className="min-w-0">
              <h3 className="text-heading-step mb-2 text-[var(--text-primary)]">
                {activeProject.headline}
              </h3>
              <p className="text-body-step mb-3 max-w-[60ch] text-pretty text-[var(--text-muted)]">
                {activeProject.description}
              </p>
              <p className="text-sm-step font-semibold text-[#3f8509]">
                {activeProject.stack} · {activeProject.year}
              </p>
            </div>

            <div className="flex flex-wrap shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="aero-gel-btn size-11"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="aero-gel-btn size-11"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm-step inline-flex items-center gap-1.5 border-b-2 border-[#1ea8dc] py-1 font-bold text-[#0e72a6] no-underline transition-colors duration-150 hover:border-[#58a614] hover:text-[#3f8509]"
              >
                View repository
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </SquigglyFrame>
      </ScrollZoom>
    </section>
  );
}
