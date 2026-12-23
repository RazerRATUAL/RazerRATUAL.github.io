import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { DimensionalSwitchSlider } from "@/components/ui/dimensional-switch-slider";
import { SquigglyFrame, SquigglyDivider } from "@/components/SquigglyFrame";
import { ScrollZoom } from "@/components/ScrollZoom";
import { SHOWCASE_PROJECTS } from "@/data/projects";

export function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const slides = React.useMemo(
    () => SHOWCASE_PROJECTS.map((item) => item.slide),
    [],
  );
  const activeProject = SHOWCASE_PROJECTS[activeIndex] ?? SHOWCASE_PROJECTS[0];

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-title"
      className="pt-4 pb-10 sm:pt-8 sm:pb-16"
    >
      <ScrollZoom className="mx-auto max-w-[1120px] px-3 sm:px-6">
        <div className="mb-4 sm:mb-5">
          <h2
            id="showcase-title"
            className="text-heading-step mb-2 text-balance text-[var(--text-primary)]"
          >
            Project showcase
          </h2>
          <p className="text-body-step max-w-[60ch] text-pretty text-[var(--text-muted)]">
            Click, swipe, or use the controls to flip through featured builds.
          </p>
        </div>

        <SquigglyFrame variant="wobble">
          <DimensionalSwitchSlider
            items={slides}
            onIndexChange={setActiveIndex}
            infinite
            direction="horizontal"
            autoplay
            autoplayDelay={4200}
            ariaLabel="Featured projects dimensional slider"
          />

          <SquigglyDivider />

          <div className="flex flex-col gap-5 px-5 py-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-10 sm:py-8 lg:px-12 lg:py-9">
            <div className="min-w-0">
              <h3 className="text-heading-step mb-2 text-[var(--text-primary)]">
                {activeProject.headline}
              </h3>
              <p className="text-body-step mb-3 max-w-[60ch] text-pretty text-[var(--text-muted)]">
                {activeProject.description}
              </p>
              <p className="text-sm-step font-semibold text-[var(--text-accent)]">
                {activeProject.stack} · {activeProject.year}
              </p>
            </div>

            <div className="flex shrink-0 items-center">
              <a
                href={activeProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm-step inline-flex items-center gap-1.5 border-b-2 border-[var(--link-accent)] py-1 font-bold text-[var(--link-accent)] no-underline transition-colors duration-150 hover:border-[var(--text-accent)] hover:text-[var(--text-accent)]"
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
