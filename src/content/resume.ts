export type YearMonth = {
  year: number;
  month: number;
};

export type ResumeProject = {
  name: string;
  version: string;
  releaseDate: YearMonth;
  url: string;
  description: string;
  technologies: readonly string[];
  highlights: readonly string[];
};

export type ResumeEntry = {
  organization: string;
  role: string;
  location: string;
  technologies: readonly string[];
  startDate: YearMonth;
  endDate: YearMonth | null;
  highlights: readonly string[];
};

export type ResumeEducation = {
  school: string;
  degree: string;
  graduationYear: number;
};

type Resume = {
  projects: readonly ResumeProject[];
  experience: readonly ResumeEntry[];
  otherExperience: readonly ResumeEntry[];
  education: readonly ResumeEducation[];
};

const projects: readonly ResumeProject[] = [
  {
    name: "Remove Silence",
    version: "v1.0.0",
    releaseDate: { year: 2026, month: 12 },
    url: "https://github.com/apdesch/remove-silence",
    description:
      "Local-first editor that finds and removes silence in spoken audio and video.",
    technologies: [
      "Next.js 16 (App Router)",
      "React 19",
      "strict TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "Canvas",
      "Web Audio",
      "WebCodecs",
      "ffmpeg",
      "Vitest",
      "Playwright",
    ],
    highlights: [
      "Built a frame-accurate timeline on Canvas with multi-level waveform rendering, zoom, snapping, trim handles, ripple delete, undo, and drop-frame timecode.",
      "Built J/K/L shuttle and reversed audio playback with an AudioWorklet, plus WebCodecs frame decoding for reverse video.",
      "Run silence detection in a Web Worker on audio streamed from a localhost-only Next.js server, which uses ffmpeg to probe media, stream byte ranges, and create frame-exact H.264 playback copies of formats browsers can't play, such as ProRes.",
      "Built a keyboard shortcut system where every shortcut can be rebound, with conflict detection, and ten light and dark themes driven by CSS variables.",
      "Built a responsive layout that runs on phones and tablets, tested on desktop Chromium and Pixel 7.",
      "Export finished files cut to the exact frame, or timelines for DaVinci Resolve, Premiere Pro and Final Cut Pro; the XML exports for each were checked by import.",
      "Wrote Vitest unit tests and Playwright end-to-end tests, including automated accessibility checks with axe. Git hooks and CI run typecheck, lint, Knip and tests on every change.",
      "AI-assisted development, with every change reviewed before commit.",
    ],
  },
];

const experience: readonly ResumeEntry[] = [
  {
    organization: "Kapwing",
    role: "Software Engineer IV",
    location: "San Francisco, CA",
    technologies: ["React", "TypeScript", "Canvas", "FFmpeg", "Cypress"],
    startDate: { year: 2019, month: 10 },
    endDate: { year: 2021, month: 1 },
    highlights: [
      "Built core features for a browser-based video editor, including the image editor, undo stack, and AI-translated subtitles.",
      "Helped grow the editor to 100,000 daily active users.",
      "Wrote Cypress end-to-end tests for common and complex user flows, improving stability and reliability.",
    ],
  },
  {
    organization: "Total Brain (a SonderMind company)",
    role: "Software Engineer, Front End Lead",
    location: "San Francisco, CA",
    technologies: [
      "React",
      "Phaser",
      "AWS",
      "Component libraries",
      "Unit testing",
    ],
    startDate: { year: 2018, month: 3 },
    endDate: { year: 2019, month: 7 },
    highlights: [
      "Led front-end development for a flagship SaaS application used by large companies; built component libraries, build systems, and unit tests.",
      "Rebuilt a former Flash mental wellness app in React, adding a brain assessment, guided meditation, memory games, and a progress dashboard.",
    ],
  },
  {
    organization: "Barn & Willow",
    role: "Front End Engineer & Designer",
    location: "Redwood City, CA",
    technologies: ["JavaScript", "Shopify", "Liquid", "UI design"],
    startDate: { year: 2017, month: 4 },
    endDate: { year: 2017, month: 10 },
    highlights: [
      "Built the entire e-commerce site, including the blog, customization tool, and sizing calculator.",
      "Optimized site-wide performance and drove a 10x increase in monthly revenue.",
    ],
  },
  {
    organization: "Elation Health",
    role: "Software Engineer",
    location: "San Francisco, CA",
    technologies: ["React", "Component architecture"],
    startDate: { year: 2016, month: 3 },
    endDate: { year: 2016, month: 9 },
    highlights: [
      "Rebuilt the front end in React, converting UI code to a component-based architecture, and shipped features for the flagship EHR application.",
    ],
  },
  {
    organization: "Mya Systems (acquired by StepStone)",
    role: "Front End Engineer",
    location: "San Francisco, CA",
    technologies: ["React", "Backbone", "Django"],
    startDate: { year: 2012, month: 8 },
    endDate: { year: 2015, month: 11 },
    highlights: [
      "Built FirstJob, an entry-level job platform and applicant tracking system.",
    ],
  },
];

const otherExperience: readonly ResumeEntry[] = [
  {
    organization: "Self-employed",
    role: "Videographer and Editor",
    location: "San Francisco, CA",
    technologies: ["DaVinci Resolve", "Color grading", "Cinematography"],
    startDate: { year: 2021, month: 1 },
    endDate: null,
    highlights: [
      "Shoot and edit video for early-stage startups, including ongoing work for a current client.",
      "Handle the full pipeline: cinematography, editing, and color grading in DaVinci Resolve.",
      "Wrote, produced, and edited a short film, working as boom operator, grip, editor, and colorist.",
    ],
  },
  {
    organization: "RIMOWA",
    role: "Client Care Specialist",
    location: "Retail · San Francisco, CA",
    technologies: [],
    startDate: { year: 2023, month: 12 },
    endDate: { year: 2026, month: 11 },
    highlights: [
      "Supported HQ's software team in updating their internal repair management app, bringing frontline retail knowledge to the work.",
      "Shot and edited internal company videos.",
    ],
  },
];

const education: readonly ResumeEducation[] = [
  {
    school: "The Art Institute of California – San Francisco",
    degree: "AS, Web Design and Interactive Media",
    graduationYear: 2009,
  },
];

const resume: Resume = { projects, experience, otherExperience, education };

export default resume;
