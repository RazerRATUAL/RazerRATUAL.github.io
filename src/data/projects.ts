import type { DimensionalSlideItem } from "@/components/ui/dimensional-switch-slider";

export type ProjectCategory = "systems" | "web" | "university";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  stack: string;
  year: string;
  url: string;
  categories: ProjectCategory[];
}

export interface ShowcaseProject extends ProjectItem {
  headline: string;
  slide: DimensionalSlideItem;
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "frutiger-buds-lab",
    title: "Frutiger Buds Lab",
    headline: "Native FreeBuds Neo controls on desktop",
    description:
      "Cross-platform Svelte 5 and Python companion bringing bi-directional phone-to-PC NVRAM sync, 10-band custom EQ, spatial audio, and a system tray switcher to Huawei FreeBuds Neo over Bluetooth Classic RFCOMM.",
    stack: "Svelte 5 · TypeScript · Python · HarmonyOS SPP",
    year: "2026",
    url: "https://github.com/RazerRATUAL/Frutiger-Buds-Lab",
    categories: ["systems", "web"],
    slide: {
      text: "Frutiger Buds Lab",
      image: "/assets/frutiger/skybox-1.png",
      artwork: "/assets/frutiger/trop-fish.png",
      accentArtwork: "/assets/frutiger/glass-sphere.png",
      artworkAlt: "Tropical fish artwork for Frutiger Buds Lab",
      glow: "rgba(118, 232, 92, 0.56)",
      gradient:
        "radial-gradient(circle at 25% 20%, #b8ff4f 0%, #3be06e 38%, #0fa8a8 74%, #08527a 100%)",
    },
  },
  {
    id: "drivemate",
    title: "DriveMate",
    headline: "Multi-process driver safety copilot",
    description:
      "CodeLap 2026 prototype coordinating camera driver-state inference, UAH-DriveSet vehicle replay, heart-rate and road-context fusion, and voice check-ins over a typed WebSocket broker.",
    stack: "Python · React · TypeScript · WebSocket Bus",
    year: "2026",
    url: "https://github.com/dragosrotea/AI_AITwins",
    categories: ["web", "systems"],
    slide: {
      text: "DriveMate",
      image: "/assets/frutiger/skybox-1.png",
      artwork: "/assets/frutiger/water-splash.png",
      accentArtwork: "/assets/frutiger/water-droplets.png",
      artworkAlt: "Water splash artwork for DriveMate",
      glow: "rgba(66, 212, 255, 0.56)",
      gradient:
        "radial-gradient(circle at 75% 20%, #9ef7ff 0%, #2bc4f5 38%, #1878d9 74%, #0c3d82 100%)",
    },
  },
  {
    id: "opengl-demo",
    title: "OpenGL 3D Scene",
    headline: "Real-time 3D scene and shader pipeline",
    description:
      "Third-year Computer Graphics project at UTCN exploring real-time 3D scene composition, dynamic lighting, camera movement, and custom GLSL shader pipelines in C++.",
    stack: "C++ · OpenGL · GLSL",
    year: "2026",
    url: "https://github.com/RazerRATUAL/OpenGL-Demo",
    categories: ["systems", "university"],
    slide: {
      text: "OpenGL 3D Scene",
      image: "/assets/frutiger/cityscape.png",
      artwork: "/assets/frutiger/crystal-globe.png",
      accentArtwork: "/assets/frutiger/aero-globe.png",
      artworkAlt: "Crystal globe artwork for OpenGL 3D Scene",
      glow: "rgba(92, 168, 255, 0.56)",
      gradient:
        "radial-gradient(circle at 30% 22%, #a8ff9e 0%, #2ee3c8 40%, #2b6be8 78%, #16308c 100%)",
    },
  },
  {
    id: "bibliotheca-odyssea",
    title: "Bibliotheca Odyssea",
    headline: "Modern catalog for private libraries",
    description:
      "Software engineering class project built to modernize private libraries with structured catalog indexing, search, and streamlined collection operations.",
    stack: "Python · Desktop UI",
    year: "2025",
    url: "https://github.com/RazerRATUAL/Bibliotheca-Odyssea",
    categories: ["web", "university"],
    slide: {
      text: "Bibliotheca Odyssea",
      image: "/assets/frutiger/green-hills.png",
      artwork: "/assets/frutiger/green-butterflies.png",
      accentArtwork: "/assets/frutiger/bubble-2.png",
      artworkAlt: "Green butterflies artwork for Bibliotheca Odyssea",
      glow: "rgba(130, 238, 126, 0.56)",
      gradient:
        "radial-gradient(circle at 70% 24%, #e8ff7a 0%, #6be34b 42%, #19a87a 78%, #0a5e52 100%)",
    },
  },
];

export const ALL_PROJECTS: ProjectItem[] = [
  ...SHOWCASE_PROJECTS,
  {
    id: "wordle-arena",
    title: "WordleArena",
    description:
      "Competitive multiplayer spin on Wordle designed for fast head-to-head word rounds in the browser.",
    stack: "JavaScript",
    year: "2025",
    url: "https://github.com/RazerRATUAL/WordleArena",
    categories: ["web"],
  },
  {
    id: "parallel-elevators",
    title: "Parallel Elevators",
    description:
      "First-year Digital Systems Design simulation in VHDL coordinating two parallel elevators across up to eight floors.",
    stack: "VHDL",
    year: "2024",
    url: "https://github.com/RazerRATUAL/Parallel-Elevators",
    categories: ["systems", "university"],
  },
  {
    id: "basketball-tracker",
    title: "Basketball Shooting Tracker",
    description:
      "Personal mobile tracking tool focused on logging live shooting sessions and measuring consistency on Android.",
    stack: "Python",
    year: "2026",
    url: "https://github.com/RazerRATUAL/Basketbal-Tracker-no-name-yet-",
    categories: ["web", "systems"],
  },
  {
    id: "pbinfo-archive",
    title: "PBinfo C/C++ Archive",
    description:
      "Structured collection of algorithmic problem solutions covering data structures, recursion, and competitive programming fundamentals.",
    stack: "C++",
    year: "Archive",
    url: "https://github.com/RazerRATUAL/PB-info-C-CPP-problems",
    categories: ["university"],
  },
];
