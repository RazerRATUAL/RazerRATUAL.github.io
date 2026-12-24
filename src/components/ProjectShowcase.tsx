import * as React from "react";
import { AeroCoverflow } from "@/components/ui/aero-coverflow";
import { SquigglyFrame, SquigglyDivider } from "@/components/SquigglyFrame";
import { ScrollZoom } from "@/components/ScrollZoom";
import { SHOWCASE_PROJECTS, type ProjectItem } from "@/data/projects";

interface ProjectShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
  modalOpen?: boolean;
}

export function ProjectShowcase({
  onSelectProject,
  modalOpen = false,
}: ProjectShowcaseProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const activeProject = SHOWCASE_PROJECTS[activeIndex] ?? SHOWCASE_PROJECTS[0];

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-title"
      className="pt-4 pb-10 sm:pt-8 sm:pb-16"
    >
      <ScrollZoom className="mx-auto max-w-[1120px] px-3.5 sm:px-6">
        <div className="mb-4 sm:mb-5">
          <h2
            id="showcase-title"
            className="text-heading-step mb-2 text-balance text-[var(--text-primary)]"
          >
            Project showcase
          </h2>
          <p className="text-body-step max-w-[60ch] text-pretty text-[var(--text-muted)]">
            Swipe, tap side cards, or click the center build to see more details.
          </p>
        </div>

        <SquigglyFrame variant="wobble" float={false}>
          <AeroCoverflow
            projects={SHOWCASE_PROJECTS}
            activeIndex={activeIndex}
            onIndexChange={setActiveIndex}
            onSelectProject={onSelectProject}
            autoplay
            autoplayDelay={4500}
            paused={modalOpen}
          />

          <SquigglyDivider />

          <div className="flex flex-col gap-4 px-4 py-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-10 sm:py-8 lg:px-12 lg:py-9">
            <div className="min-w-0">
              <h3 className="text-heading-step mb-2 text-[var(--text-primary)]">
                {activeProject.headline}
              </h3>
              <p className="text-body-step mb-3 max-w-[60ch] text-pretty text-[var(--text-muted)]">
                {activeProject.summary}
              </p>
              <p className="text-sm-step font-semibold text-[var(--text-accent)]">
                {activeProject.stack} · {activeProject.year}
              </p>
            </div>

            <div className="flex w-full shrink-0 items-center sm:w-auto">
              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                className="aero-gel-btn w-full px-5 py-2.5 text-xs font-bold tracking-wide sm:w-auto sm:px-4 sm:py-2"
              >
                See more details
              </button>
            </div>
          </div>
        </SquigglyFrame>
      </ScrollZoom>
    </section>
  );
}
