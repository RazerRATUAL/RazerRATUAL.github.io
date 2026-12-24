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

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const onAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      const dest = hash === "#top" ? 0 : document.querySelector(hash);
      if (dest !== null) {
        e.preventDefault();
        lenis.scrollTo(dest as HTMLElement | number, { offset: -72 });
      }
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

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
