export type ProjectCategory = "systems" | "web" | "university";

export interface ProjectSlideVisual {
  image: string;
  screenshot?: string;
  artwork: string;
  accentArtwork?: string;
  artworkAlt: string;
  glow: string;
  gradient: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  headline: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string;
  year: string;
  url: string;
  categories: ProjectCategory[];
  visual: ProjectSlideVisual;
}

export const SHOWCASE_PROJECTS: ProjectItem[] = [
  {
    id: "frutiger-buds-lab",
    title: "Frutiger Buds Lab",
    headline: "Native FreeBuds Neo controls on desktop",
    summary:
      "Desktop companion with NVRAM sync, 10-band EQ, and tray controls for FreeBuds Neo.",
    description:
      "Cross-platform Svelte 5 and Python companion bringing bi-directional phone-to-PC NVRAM sync, 10-band custom EQ, spatial audio, and a system tray switcher to Huawei FreeBuds Neo over Bluetooth Classic RFCOMM.",
    highlights: [
      "Bi-directional phone-to-PC NVRAM sync over Bluetooth Classic RFCOMM",
      "10-band custom equalizer, ANC modes, and spatial audio controls",
      "Lightweight Svelte 5 desktop UI paired with a system tray switcher",
    ],
    stack: "Svelte 5 · TypeScript · Python · HarmonyOS SPP",
    year: "2026",
    url: "https://github.com/RazerRATUAL/Frutiger-Buds-Lab",
    categories: ["systems", "web"],
    visual: {
      image: "/assets/frutiger/skybox-1.png",
      screenshot: "/assets/previews/frutiger-buds-lab.jpg",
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
    summary:
      "Real-time driver safety copilot fusing camera vision, telemetry, and voice alerts.",
    description:
      "CodeLap 2026 prototype coordinating camera driver-state inference, UAH-DriveSet vehicle replay, heart-rate and road-context fusion, and voice check-ins over a typed WebSocket broker.",
    highlights: [
      "Real-time camera driver-state inference fused with road-context telemetry",
      "UAH-DriveSet vehicle replay and simulated heart-rate signal pipeline",
      "Typed WebSocket broker coordinating Python inference and React UI",
    ],
    stack: "Python · React · TypeScript · WebSocket Bus",
    year: "2026",
    url: "https://github.com/dragosrotea/AI_AITwins",
    categories: ["web", "systems"],
    visual: {
      image: "/assets/frutiger/skybox-1.png",
      screenshot: "/assets/previews/drivemate.jpg",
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
    summary:
      "Interactive C++ and GLSL 3D scene with dynamic lighting and free-camera motion.",
    description:
      "Third-year Computer Graphics project at UTCN exploring real-time 3D scene composition, dynamic lighting, camera movement, and custom GLSL shader pipelines in C++.",
    highlights: [
      "Custom GLSL vertex and fragment shader pipeline in modern C++",
      "Dynamic directional, point, and ambient lighting with shadow mapping",
      "Interactive free-camera navigation across textured 3D geometry",
    ],
    stack: "C++ · OpenGL · GLSL",
    year: "2026",
    url: "https://github.com/RazerRATUAL/OpenGL-Demo",
    categories: ["systems", "university"],
    visual: {
      image: "/assets/frutiger/cityscape.png",
      screenshot: "/assets/previews/opengl-demo.jpg",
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
    summary:
      "Desktop catalog manager for indexing and searching private book collections.",
    description:
      "Software engineering class project built to modernize private libraries with structured catalog indexing, search, and streamlined collection operations.",
    highlights: [
      "Structured indexing and fast filtering across private book collections",
      "Streamlined lending, cataloging, and member collection workflows",
      "Clean desktop interface engineered for Software Engineering coursework",
    ],
    stack: "Python · Desktop UI",
    year: "2025",
    url: "https://github.com/RazerRATUAL/Bibliotheca-Odyssea",
    categories: ["web", "university"],
    visual: {
      image: "/assets/frutiger/green-hills.png",
      screenshot: "/assets/previews/bibliotheca-odyssea.jpg",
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
    headline: "Fast head-to-head multiplayer word rounds",
    summary: "Fast head-to-head multiplayer Wordle rounds in the browser.",
    description:
      "Competitive multiplayer spin on Wordle designed for fast head-to-head word rounds in the browser.",
    highlights: [
      "Head-to-head competitive word guessing rounds in the browser",
      "Instant feedback tile animations and round scoring",
      "Built in vanilla JavaScript for snappy client-side play",
    ],
    stack: "JavaScript",
    year: "2025",
    url: "https://github.com/RazerRATUAL/WordleArena",
    categories: ["web"],
    visual: {
      image: "/assets/frutiger/skybox-1.png",
      artwork: "/assets/frutiger/aero-globe.png",
      accentArtwork: "/assets/frutiger/bubble-1.png",
      artworkAlt: "Aero globe artwork for WordleArena",
      glow: "rgba(124, 232, 255, 0.52)",
      gradient:
        "radial-gradient(circle at 28% 20%, #a8ff8e 0%, #34d9a2 42%, #168be0 80%, #0b4a8a 100%)",
    },
  },
  {
    id: "parallel-elevators",
    title: "Parallel Elevators",
    headline: "Dual-elevator digital logic controller in VHDL",
    summary:
      "VHDL simulation coordinating two parallel elevators across eight floors.",
    description:
      "First-year Digital Systems Design simulation in VHDL coordinating two parallel elevators across up to eight floors.",
    highlights: [
      "State-machine scheduling for two independent elevator shafts",
      "Supports up to eight floors with request queuing and priority logic",
      "Verified through Digital Systems Design timing simulations",
    ],
    stack: "VHDL",
    year: "2024",
    url: "https://github.com/RazerRATUAL/Parallel-Elevators",
    categories: ["systems", "university"],
    visual: {
      image: "/assets/frutiger/cityscape.png",
      artwork: "/assets/frutiger/glass-sphere.png",
      accentArtwork: "/assets/frutiger/water-drop.png",
      artworkAlt: "Glass sphere artwork for Parallel Elevators",
      glow: "rgba(110, 224, 72, 0.52)",
      gradient:
        "radial-gradient(circle at 72% 24%, #d4ff78 0%, #52d95c 44%, #109986 80%, #094f57 100%)",
    },
  },
  {
    id: "basketball-tracker",
    title: "Basketball Shooting Tracker",
    headline: "Live shot logging and consistency analytics",
    summary:
      "Android tool for logging live shooting sessions and tracking consistency.",
    description:
      "Personal mobile tracking tool focused on logging live shooting sessions and measuring consistency on Android.",
    highlights: [
      "Quick court-side logging for live shooting drills and attempts",
      "Tracks session-over-session shooting percentage and consistency",
      "Built in Python for portable Android training sessions",
    ],
    stack: "Python",
    year: "2026",
    url: "https://github.com/RazerRATUAL/Basketbal-Tracker-no-name-yet-",
    categories: ["web", "systems"],
    visual: {
      image: "/assets/frutiger/green-hills.png",
      artwork: "/assets/frutiger/balloon.png",
      accentArtwork: "/assets/frutiger/bubble-3.png",
      artworkAlt: "Balloon artwork for Basketball Shooting Tracker",
      glow: "rgba(166, 245, 110, 0.54)",
      gradient:
        "radial-gradient(circle at 30% 24%, #fff38a 0%, #86e84b 42%, #1ab29c 78%, #0c5e68 100%)",
    },
  },
  {
    id: "pbinfo-archive",
    title: "PBinfo C/C++ Archive",
    headline: "Algorithmic & competitive programming archive",
    summary:
      "Algorithmic problem solutions covering data structures and competitive programming.",
    description:
      "Structured collection of algorithmic problem solutions covering data structures, recursion, and competitive programming fundamentals.",
    highlights: [
      "Organized C and C++ solutions across core algorithmic topics",
      "Covers recursion, dynamic structures, graphs, and sorting",
      "Reference archive from foundational competitive programming practice",
    ],
    stack: "C++",
    year: "Archive",
    url: "https://github.com/RazerRATUAL/PB-info-C-CPP-problems",
    categories: ["university"],
    visual: {
      image: "/assets/frutiger/skybox-1.png",
      artwork: "/assets/frutiger/water-drop.png",
      accentArtwork: "/assets/frutiger/crystal-globe.png",
      artworkAlt: "Water drop artwork for PBinfo C/C++ Archive",
      glow: "rgba(92, 206, 255, 0.52)",
      gradient:
        "radial-gradient(circle at 68% 22%, #b8fff2 0%, #3ad2d9 42%, #1b7ae0 80%, #0d3b7d 100%)",
    },
  },
];
