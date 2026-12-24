import { SquigglyFrame, SquigglyDivider } from "@/components/SquigglyFrame";
import { ScrollZoom } from "@/components/ScrollZoom";
import { ALL_PROJECTS, type ProjectItem } from "@/data/projects";

interface ProjectIndexProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectIndex({ onSelectProject }: ProjectIndexProps) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-8 sm:py-16">
      <ScrollZoom className="mx-auto max-w-[1120px] px-3.5 sm:px-6">
        <div className="mb-5 sm:mb-6">
          <h2 id="projects-title" className="text-heading-step mb-2 text-balance text-[var(--text-primary)]">
            Github Projects
          </h2>
          <p className="text-body-step max-w-[58ch] text-pretty text-[var(--text-muted)]">
            All my repositories from GitHub. Click any project to see more details.
          </p>
        </div>

        <SquigglyFrame variant="organic" float={false} className="py-2 sm:py-5">
          {/* Atmospheric translucent Frutiger accents */}
          <img
            src="/assets/frutiger/lens-flare.png"
            alt=""
            aria-hidden="true"
            className="aero-spin-slow pointer-events-none absolute -top-20 -right-16 z-0 hidden w-72 opacity-22 mix-blend-screen sm:block"
          />
          <img
            src="/assets/frutiger/water-fountain.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-0 z-0 hidden w-56 opacity-16 sm:block"
          />

          <ul className="relative z-10 m-0 list-none p-0">
            {ALL_PROJECTS.map((project, idx) => (
              <li key={project.id}>
                {idx > 0 && <SquigglyDivider />}
                <div
                  onClick={() => onSelectProject(project)}
                  className="grid cursor-pointer grid-cols-1 items-baseline gap-2.5 px-4 py-4 transition-[background-color,transform,box-shadow] duration-200 hover:bg-[var(--row-hover)] hover:shadow-[inset_0_0_24px_rgba(124,232,255,0.28)] sm:px-9 sm:py-6 sm:hover:translate-x-1 md:grid-cols-[minmax(0,1fr)_auto] md:gap-6 lg:px-12"
                >
                  <div className="min-w-0">
                    <h3 className="font-display text-body-step mb-1.5 font-bold text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="text-body-step m-0 max-w-[62ch] text-pretty text-[var(--text-muted)]">
                      {project.summary}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3 md:justify-end">
                    <p className="text-sm-step m-0 font-medium text-[var(--text-muted)] md:whitespace-nowrap">
                      {project.stack} · {project.year}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProject(project);
                      }}
                      className="aero-gel-btn px-3.5 py-2 text-xs font-bold sm:px-3 sm:py-1"
                    >
                      See more details
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </SquigglyFrame>
      </ScrollZoom>
    </section>
  );
}
