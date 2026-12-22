import type { WarpCard } from "@/components/ui/warp-carousel";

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
  card: WarpCard;
}

const ELECTRIC_LIME_CITRUS_MESH = [
  "#0e8f4b", "#1ab85c", "#3be04e", "#76f23d", "#24cc6f", "#0b7a4f",
  "#13a86b", "#2ee368", "#65f745", "#b8ff4f", "#3be07e", "#108f6e",
  "#12b891", "#33eba0", "#8cf74a", "#dbff6e", "#52f09e", "#14a68e",
  "#0fa8a8", "#2ee3c8", "#70f57c", "#c8ff8c", "#42e8b8", "#1291b8",
  "#0d88b8", "#1ec4d9", "#47e69b", "#96ff7a", "#26d1c8", "#0c75a8",
  "#0b6e9e", "#159ec4", "#2bc9a8", "#5be68c", "#18a8b5", "#095c8c",
  "#08527a", "#107aa3", "#1aa199", "#2eb882", "#128296", "#07476b",
];

const TROPICAL_SUNSET_AQUA_MESH = [
  "#d92678", "#f24472", "#ff6b52", "#ff993b", "#f0517a", "#a81d6d",
  "#e63780", "#ff5978", "#ff874d", "#ffbf47", "#ff6687", "#bf247d",
  "#d1369c", "#ff6699", "#ffa659", "#ffe066", "#ff7aa8", "#9e2496",
  "#8f3bd6", "#eb5ea8", "#ff8585", "#ffd480", "#f274c4", "#5c3bd6",
  "#307be8", "#7873f0", "#f277b8", "#ffba75", "#70a8ff", "#216cd9",
  "#1888e0", "#38b6ff", "#85c7ff", "#ffd1a8", "#2bb5f5", "#1373c4",
  "#0f5ea8", "#1f94e0", "#42c2ff", "#7df9ff", "#1ca3de", "#0b5294",
];

const HOLO_VIOLET_CYAN_MESH = [
  "#2647d9", "#3b66f5", "#6e5cff", "#a84df5", "#4c59ed", "#1e37b8",
  "#2b6be8", "#4791ff", "#8770ff", "#d15eff", "#5e75ff", "#2454d4",
  "#1fa3f5", "#42c2ff", "#9c82ff", "#eb7dff", "#759eff", "#2185e6",
  "#17c4f5", "#63e0ff", "#ad9cff", "#f5a3ff", "#80c7ff", "#1ca8e8",
  "#14a8e0", "#47d1ff", "#85a8ff", "#d98cff", "#57bfff", "#198cd4",
  "#1378c7", "#2bb0f0", "#5e8cf5", "#a36ee8", "#3b94e6", "#1463b0",
  "#0e5299", "#1d82cf", "#3c6be0", "#7252cc", "#266ec2", "#0f4285",
];

const JUICY_MINT_GOLD_MESH = [
  "#009e82", "#00bf8f", "#2ee38d", "#8df55b", "#14cc92", "#008578",
  "#00b59c", "#1ad99d", "#5bf07e", "#c9ff5c", "#33e096", "#009999",
  "#00c4bd", "#2be8ba", "#87fa75", "#ffe759", "#4ff0a8", "#00a6ba",
  "#0eb8d4", "#3be8d6", "#9eff85", "#fff085", "#6bf2bd", "#1499c4",
  "#1094bf", "#2bc9cc", "#63f09c", "#ffdf78", "#38d9b8", "#0d7aa8",
  "#0b759e", "#1ba8b5", "#3bd198", "#a8e66e", "#22b0a6", "#0a5e85",
  "#085273", "#128091", "#24a884", "#66bf5c", "#168785", "#07425e",
];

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
    card: {
      title: "Frutiger Buds\nLab",
      value: "",
      footer: "Svelte 5 · Python · RFCOMM",
      detail: "none",
      image: "/assets/frutiger/trop-fish.png",
      glow: "#4be342",
      mesh: ELECTRIC_LIME_CITRUS_MESH,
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
    card: {
      title: "DriveMate\nCodeLap 2026",
      value: "",
      footer: "Python · React · Computer Vision",
      detail: "none",
      image: "/assets/frutiger/water-splash.png",
      glow: "#ff6b7a",
      mesh: TROPICAL_SUNSET_AQUA_MESH,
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
    card: {
      title: "OpenGL\n3D Scene",
      value: "",
      footer: "C++ · OpenGL · GLSL",
      detail: "none",
      image: "/assets/frutiger/crystal-globe.png",
      glow: "#9a6bff",
      mesh: HOLO_VIOLET_CYAN_MESH,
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
    card: {
      title: "Bibliotheca\nOdyssea",
      value: "",
      footer: "Python · Software Engineering",
      detail: "none",
      image: "/assets/frutiger/green-butterflies.png",
      glow: "#1fd9b5",
      mesh: JUICY_MINT_GOLD_MESH,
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
