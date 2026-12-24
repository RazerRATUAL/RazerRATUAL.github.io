import * as React from "react";
import Lenis from "lenis";
import { AudioProvider } from "@/context/AudioProvider";
import { Header } from "@/components/Header";
import { AeroBackdrop } from "@/components/AeroBackdrop";
import { InteractiveBubbles } from "@/components/InteractiveBubbles";
import { AeroSplashScreen } from "@/components/AeroSplashScreen";
import { AeroSkybar } from "@/components/AeroSkybar";
import { AeroMusicPlayer } from "@/components/AeroMusicPlayer";
import { Hero } from "@/components/Hero";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { ProjectIndex } from "@/components/ProjectIndex";
import { ContactSection } from "@/components/ContactSection";
import { ProjectModal } from "@/components/ProjectModal";
import { ALL_PROJECTS, type ProjectItem } from "@/data/projects";

export function App() {
  const [selectedProject, setSelectedProject] = React.useState<ProjectItem | null>(null);
  const lenisRef = React.useRef<Lenis | null>(null);

  React.useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!reduced && !isCoarsePointer) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    }

    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      const dest = hash === "#top" ? 0 : document.querySelector(hash);
      if (dest !== null) {
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(dest as HTMLElement | number, { offset: -72 });
        } else if (dest === 0) {
          window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        } else {
          const y = (dest as HTMLElement).getBoundingClientRect().top + window.scrollY - 68;
          window.scrollTo({ top: Math.max(0, y), behavior: reduced ? "auto" : "smooth" });
        }
      }
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  React.useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject]);

  return (
    <AudioProvider>
      <div id="top" className="relative min-h-dvh">
        <AeroSplashScreen />
        <div className="aurora-backdrop" aria-hidden="true" />
        <AeroBackdrop />
        <InteractiveBubbles />
        <Header />
        <main className="relative z-10">
          <AeroSkybar />
          <Hero />
          <ProjectShowcase
            onSelectProject={setSelectedProject}
            modalOpen={selectedProject !== null}
          />
          <ProjectIndex onSelectProject={setSelectedProject} />
          <ContactSection />
        </main>
        <AeroMusicPlayer />
        <ProjectModal
          project={selectedProject}
          projects={ALL_PROJECTS}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
        />
      </div>
    </AudioProvider>
  );
}

export default App;
