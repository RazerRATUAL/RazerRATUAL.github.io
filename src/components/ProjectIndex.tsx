import { ArrowUpRight } from "lucide-react";
import { SquigglyFrame, SquigglyDivider } from "@/components/SquigglyFrame";
import { ScrollZoom } from "@/components/ScrollZoom";
import { ALL_PROJECTS } from "@/data/projects";

export function ProjectIndex() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-8 sm:py-16">
      <ScrollZoom className="mx-auto max-w-[1120px] px-3 sm:px-6">
        <div className="mb-5 sm:mb-6">
          <h2 id="projects-title" className="text-heading-step mb-2 text-balance text-[var(--text-primary)]">
            Github Projects
          </h2>
          <p className="text-body-step max-w-[58ch] text-pretty text-[var(--text-muted)]">
            All my repositories from GitHub.
          </p>
        </div>

        <SquigglyFrame variant="organic" float={false} className="py-3 sm:py-5">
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
                <div className="grid grid-cols-1 items-baseline gap-2 px-5 py-5 transition-[background-color,transform,box-shadow] duration-200 hover:translate-x-1 hover:bg-[var(--row-hover)] hover:shadow-[inset_0_0_24px_rgba(124,232,255,0.28)] sm:px-9 sm:py-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-6 lg:px-12">
                  <div className="min-w-0">
                    <h3 className="font-display text-body-step mb-1.5 font-bold">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[var(--text-primary)] no-underline transition-colors duration-150 hover:text-[var(--link-accent)]"
                      >
                        {project.title}
                        <ArrowUpRight className="size-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                      </a>
                    </h3>
                    <p className="text-body-step m-0 max-w-[62ch] text-pretty text-[var(--text-muted)]">
                      {project.description}
                    </p>
                  </div>
                  <p className="text-sm-step m-0 font-medium text-[var(--text-muted)] md:whitespace-nowrap">
                    {project.stack} · {project.year}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </SquigglyFrame>
      </ScrollZoom>
    </section>
  );
}
