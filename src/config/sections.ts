import { TOKENS } from "./tokens";

export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "achievements"
  | "education"
  | "contact";

export type ChapterId = "introduction" | "technology" | "builder" | "future";

export interface ChapterConfig {
  id: ChapterId;
  number: string;
  label: string;
  headline: string;
  sections: SectionId[];
}

export interface SectionCameraConfig {
  position: [number, number, number];
  lookAt: [number, number, number];
  mobilePosition: [number, number, number];
  mobileLookAt: [number, number, number];
}

export interface SectionLightingConfig {
  accentColor: string;
  secondaryColor: string;
  ambientIntensity: number;
  keyIntensity: number;
  fogNear: number;
  fogFar: number;
}

export interface SectionConfig {
  id: SectionId;
  index: number;
  step: string;
  chapterId: ChapterId;
  chapterNumber: string;
  chapterLabel: string;
  navLabel: string;
  waypointLabel: string;
  sceneZ: number;
  sequenceRange: [number, number];
  camera: SectionCameraConfig;
  lighting: SectionLightingConfig;
}

export const CHAPTER_CONFIGS: ChapterConfig[] = [
  {
    id: "introduction",
    number: "01",
    label: "01 / INTRODUCTION",
    headline: "BUILDING WHAT'S NEXT.",
    sections: ["hero", "about"],
  },
  {
    id: "technology",
    number: "02",
    label: "02 / TECHNOLOGY",
    headline: "THINK. DESIGN. ENGINEER.",
    sections: ["skills"],
  },
  {
    id: "builder",
    number: "03",
    label: "03 / PROJECTS",
    headline: "IDEAS INTO REALITY.",
    sections: ["projects", "achievements"],
  },
  {
    id: "future",
    number: "04",
    label: "04 / FUTURE",
    headline: "LET'S BUILD SOMETHING EXTRAORDINARY.",
    sections: ["education", "contact"],
  },
];

export const SECTION_CONFIGS: SectionConfig[] = [
  {
    id: "hero",
    index: 0,
    step: "01",
    chapterId: "introduction",
    chapterNumber: "01",
    chapterLabel: "01 / INTRODUCTION",
    navLabel: "Home",
    waypointLabel: "01 Hero",
    sceneZ: 0,
    sequenceRange: [0, 8],
    camera: {
      position: [0.0, 0.22, 6.8],
      lookAt: [0.75, 0.05, 0.0],
      mobilePosition: [0.0, 0.35, 7.6],
      mobileLookAt: [0.25, 0.45, -1.2],
    },
    lighting: {
      accentColor: TOKENS.colors.electricBlue,
      secondaryColor: TOKENS.colors.violet,
      ambientIntensity: 0.44,
      keyIntensity: 1.3,
      fogNear: 9,
      fogFar: 30,
    },
  },
  {
    id: "about",
    index: 1,
    step: "02",
    chapterId: "introduction",
    chapterNumber: "01",
    chapterLabel: "01 / INTRODUCTION",
    navLabel: "About",
    waypointLabel: "02 About",
    sceneZ: -16,
    sequenceRange: [8, 16],
    camera: {
      position: [-0.7, 0.45, -10.5],
      lookAt: [0.35, 0.15, -16.0],
      mobilePosition: [-0.25, 0.55, -10.2],
      mobileLookAt: [0.2, 0.2, -16.0],
    },
    lighting: {
      accentColor: TOKENS.colors.electricCore,
      secondaryColor: TOKENS.colors.violet,
      ambientIntensity: 0.4,
      keyIntensity: 1.15,
      fogNear: 8,
      fogFar: 28,
    },
  },
  {
    id: "skills",
    index: 2,
    step: "03",
    chapterId: "technology",
    chapterNumber: "02",
    chapterLabel: "02 / TECHNOLOGY",
    navLabel: "Skills",
    waypointLabel: "03 Skills",
    sceneZ: -30,
    sequenceRange: [16, 24],
    camera: {
      position: [-0.35, 0.85, -24.5],
      lookAt: [0.65, 0.1, -30.0],
      mobilePosition: [0.0, 0.85, -23.8],
      mobileLookAt: [0.35, 0.15, -30.0],
    },
    lighting: {
      accentColor: TOKENS.colors.electricBlue,
      secondaryColor: TOKENS.colors.violetSoft,
      ambientIntensity: 0.45,
      keyIntensity: 1.25,
      fogNear: 9,
      fogFar: 29,
    },
  },
  {
    id: "projects",
    index: 3,
    step: "04",
    chapterId: "builder",
    chapterNumber: "03",
    chapterLabel: "03 / PROJECTS",
    navLabel: "Projects",
    waypointLabel: "04 Projects",
    sceneZ: -48,
    sequenceRange: [24, 34],
    camera: {
      position: [-0.4, 0.35, -42.5],
      lookAt: [0.55, 0.1, -48.0],
      mobilePosition: [0.0, 0.45, -41.8],
      mobileLookAt: [0.25, 0.1, -48.0],
    },
    lighting: {
      accentColor: TOKENS.colors.iceCyan,
      secondaryColor: TOKENS.colors.indigoSoft,
      ambientIntensity: 0.42,
      keyIntensity: 1.2,
      fogNear: 9,
      fogFar: 31,
    },
  },
  {
    id: "achievements",
    index: 4,
    step: "05",
    chapterId: "builder",
    chapterNumber: "03",
    chapterLabel: "03 / ACHIEVEMENTS",
    navLabel: "Awards",
    waypointLabel: "05 Awards",
    sceneZ: -64,
    sequenceRange: [34, 40],
    camera: {
      position: [-0.55, 0.65, -58.5],
      lookAt: [0.65, 0.1, -64.0],
      mobilePosition: [-0.15, 0.7, -58.0],
      mobileLookAt: [0.3, 0.15, -64.0],
    },
    lighting: {
      accentColor: TOKENS.colors.amberGold,
      secondaryColor: TOKENS.colors.electricBlue,
      ambientIntensity: 0.48,
      keyIntensity: 1.38,
      fogNear: 9,
      fogFar: 30,
    },
  },
  {
    id: "education",
    index: 5,
    step: "06",
    chapterId: "future",
    chapterNumber: "04",
    chapterLabel: "04 / EDUCATION",
    navLabel: "Education",
    waypointLabel: "06 Education",
    sceneZ: -80,
    sequenceRange: [40, 44],
    camera: {
      position: [-0.45, 0.55, -74.5],
      lookAt: [0.6, 0.15, -80.0],
      mobilePosition: [-0.1, 0.6, -74.0],
      mobileLookAt: [0.25, 0.15, -80.0],
    },
    lighting: {
      accentColor: TOKENS.colors.indigoSoft,
      secondaryColor: TOKENS.colors.electricBlue,
      ambientIntensity: 0.44,
      keyIntensity: 1.22,
      fogNear: 9,
      fogFar: 30,
    },
  },
  {
    id: "contact",
    index: 6,
    step: "07",
    chapterId: "future",
    chapterNumber: "04",
    chapterLabel: "04 / FUTURE",
    navLabel: "Contact",
    waypointLabel: "07 Contact",
    sceneZ: -96,
    sequenceRange: [44, 47],
    camera: {
      position: [0.0, 0.45, -89.0],
      lookAt: [0.0, 0.1, -96.0],
      mobilePosition: [0.0, 0.55, -88.2],
      mobileLookAt: [0.0, 0.15, -96.0],
    },
    lighting: {
      accentColor: TOKENS.colors.iceCyan,
      secondaryColor: TOKENS.colors.violet,
      ambientIntensity: 0.38,
      keyIntensity: 1.1,
      fogNear: 10,
      fogFar: 34,
    },
  },
];

export const SECTION_IDS: SectionId[] = SECTION_CONFIGS.map((s) => s.id);

export const SECTION_BY_ID: Record<SectionId, SectionConfig> = SECTION_CONFIGS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SectionId, SectionConfig>
);
