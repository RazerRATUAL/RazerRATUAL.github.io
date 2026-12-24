import * as React from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { generateOrganicRadii } from "@/lib/organic-shapes";

interface ProjectModalProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  projects,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  const radii = React.useMemo(() => generateOrganicRadii(20, 34), []);
  const scrollBodyRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (project) {
      scrollBodyRef.current?.scrollTo({ top: 0 });
    }
  }, [project?.id]);

  React.useEffect(() => {
    if (!project) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && projects.length > 1) {
        const idx = projects.findIndex((p) => p.id === project.id);
        if (idx !== -1) {
          onSelectProject(projects[(idx - 1 + projects.length) % projects.length]);
        }
      } else if (e.key === "ArrowRight" && projects.length > 1) {
        const idx = projects.findIndex((p) => p.id === project.id);
        if (idx !== -1) {
          onSelectProject(projects[(idx + 1) % projects.length]);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, onSelectProject, project, projects]);

  if (!project) return null;

  const currentIdx = projects.findIndex((p) => p.id === project.id);
  const goPrev = () => {
    if (projects.length <= 1 || currentIdx === -1) return;
    onSelectProject(projects[(currentIdx - 1 + projects.length) % projects.length]);
  };
  const goNext = () => {
    if (projects.length <= 1 || currentIdx === -1) return;
    onSelectProject(projects[(currentIdx + 1) % projects.length]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center overscroll-contain bg-[#0b2408]/45 p-2.5 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="aero-modal-in aero-window flex max-h-[92dvh] w-full max-w-[660px] flex-col sm:max-h-[90dvh]"
        style={{ borderRadius: radii.outer }}
      >
        <div
          className="aero-window__body flex min-h-0 flex-1 flex-col"
          style={{ borderRadius: radii.inner }}
        >
          {/* Vista / Aero Glass Titlebar (pinned so Close is always reachable) */}
          <div
            className="flex shrink-0 items-center justify-between gap-3 border-b border-white/75 px-4 py-2.5 sm:px-6 sm:py-3"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.84) 0%, rgba(186,250,148,0.48) 100%)",
            }}
          >
            <h2
              id="project-modal-title"
              className="font-display m-0 truncate text-sm font-bold text-[var(--text-primary)] sm:text-lg"
            >
              {project.title}
            </h2>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="aero-gel-btn size-9 shrink-0"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          {/* Dedicated Scroll Container for Mobile & Desktop */}
          <div
            ref={scrollBodyRef}
            data-lenis-prevent
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {/* Glossy Visual Banner */}
            <div
              className="relative h-40 w-full shrink-0 overflow-hidden sm:h-64"
              style={{ background: project.visual.gradient }}
            >
              {project.visual.screenshot ? (
                <img
                  src={project.visual.screenshot}
                  alt={`${project.title} preview`}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
                />
              ) : (
                <>
                  <img
                    src={project.visual.image}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-32 mix-blend-soft-light"
                  />
                  <img
                    src="/assets/frutiger/flare-1.png"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 object-contain opacity-65 mix-blend-screen"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-5">
                    <img
                      src={project.visual.artwork}
                      alt={project.visual.artworkAlt}
                      className="aero-bob-medium max-h-[82%] max-w-[75%] object-contain drop-shadow-[0_14px_24px_rgba(9,45,25,0.36)]"
                    />
                  </div>
                </>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 top-2 h-[38%] rounded-xl"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.03) 100%)",
                }}
              />
            </div>

            {/* Content Body */}
            <div className="flex flex-col gap-3.5 px-4 py-4 pb-6 sm:gap-4 sm:px-7 sm:py-6">
              <div>
                <h3 className="text-heading-step mb-2 text-[var(--text-primary)]">
                  {project.headline}
                </h3>
                <p className="text-body-step m-0 text-pretty text-[var(--text-muted)]">
                  {project.description}
                </p>
              </div>

              <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5 text-xs text-[var(--text-primary)] sm:text-sm">
                {project.highlights.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>

              <p className="text-sm-step m-0 font-semibold text-[var(--text-accent)]">
                {project.stack} · {project.year}
              </p>

              {/* Footer Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--divider-color)] pt-4">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aero-cta px-4 py-2.5 text-xs sm:px-7 sm:py-3.5 sm:text-base"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous project preview"
                    className="aero-gel-btn size-10"
                  >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next project preview"
                    className="aero-gel-btn size-10"
                  >
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
