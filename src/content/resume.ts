export type YearMonth = {
  year: number;
  month: number;
};

export type ResumeProject = {
  name: string;
  releaseDate: YearMonth;
  url: string;
  description: string;
  technologies: readonly string[];
  highlights: readonly string[];
};

export type ResumeEntry = {
  organization: string;
  url: string | null;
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
    releaseDate: { year: 2026, month: 12 },
    url: "https://github.com/apdesch/remove-silence",
    description:
      "Open-source editor that finds and cuts the silences in spoken audio and video.",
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
      "Directed the design and built it with Claude Code, setting the scope and coding rules and testing it in real use.",
      "Built a frame-accurate timeline on Canvas with waveforms, zoom, snapping, trimming and undo.",
      "Tuned audio scrubbing against DaVinci Resolve and Reaper until the sound matched the playhead.",
      "Removed stalls at skipped silences by switching between two synchronized video players.",
      "Exports finished files, or timelines for Premiere Pro, Final Cut Pro and DaVinci Resolve, each checked by import.",
    ],
  },
];

const experience: readonly ResumeEntry[] = [
  {
    organization: "Kapwing",
    url: "https://kapwing.com",
    role: "Software Engineer IV",
    location: "San Francisco, CA",
    technologies: ["React", "TypeScript", "Canvas", "FFmpeg", "Cypress"],
    startDate: { year: 2019, month: 10 },
    endDate: { year: 2021, month: 1 },
    highlights: [
      "Built the image editor in a week, with drawing, panning, zooming, saving and its own undo stack.",
      "Built undo for the main video editor in React and TypeScript, and added AI translation to its subtitles.",
      "Wrote Cypress end-to-end tests for common and complex user flows, improving stability.",
    ],
  },
  {
    organization: "Total Brain (a SonderMind company)",
    url: "https://totalbrain.com",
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
      "Led a team of four engineers, assigning weekly work and reviewing code, and never missed a deadline.",
      "Rebuilt all 10 Flash brain assessments for the web in two months, matching their neuroscience papers.",
      "Added brain games and guided meditation, and built a custom player for video streamed from AWS.",
      "Replaced Flash so the product worked on phones, and kept web and mobile features in sync.",
    ],
  },
  {
    organization: "Barn & Willow",
    url: "https://barnandwillow.com",
    role: "Front End Engineer & Designer",
    location: "Redwood City, CA",
    technologies: ["JavaScript", "Shopify", "Liquid", "UI design"],
    startDate: { year: 2017, month: 4 },
    endDate: { year: 2017, month: 10 },
    highlights: [
      "Redesigned the entire Shopify store, added a blog, and built a questionnaire that calculates measurements.",
      "Cut checkout loading from five minutes to a few seconds; monthly revenue rose about 10x the next month.",
    ],
  },
  {
    organization: "Elation Health",
    url: "https://elationhealth.com",
    role: "Software Engineer",
    location: "San Francisco, CA",
    technologies: ["React", "Component architecture"],
    startDate: { year: 2016, month: 3 },
    endDate: { year: 2016, month: 9 },
    highlights: [
      "Rebuilt the front end of the flagship health records app as React components, and shipped new features.",
    ],
  },
  {
    organization: "Mya Systems (acquired by StepStone)",
    url: null,
    role: "Front End Engineer",
    location: "San Francisco, CA",
    technologies: ["React", "Backbone", "Django"],
    startDate: { year: 2012, month: 8 },
    endDate: { year: 2015, month: 11 },
    highlights: [
      "Built FirstJob, an entry-level job platform and applicant tracking system, with React, Backbone and Django.",
    ],
  },
  {
    organization: "Hot Shot Media",
    url: null,
    role: "UI Engineer",
    location: "San Francisco, CA",
    technologies: [],
    startDate: { year: 2010, month: 2 },
    endDate: { year: 2012, month: 5 },
    highlights: [
      "Designed and developed photography apps and games, and designed the flagship product’s logo.",
    ],
  },
];

const otherExperience: readonly ResumeEntry[] = [
  {
    organization: "Freelance",
    url: null,
    role: "Videographer and Editor",
    location: "San Francisco, CA",
    technologies: ["DaVinci Resolve", "Color grading", "Cinematography"],
    startDate: { year: 2021, month: 1 },
    endDate: null,
    highlights: [
      "Shoot, edit and color grade video for startups and local businesses.",
      "Edited and color graded a short film, and worked on set as boom operator and grip.",
    ],
  },
  {
    organization: "RIMOWA",
    url: null,
    role: "Client Care Specialist",
    location: "Retail · San Francisco, CA",
    technologies: [],
    startDate: { year: 2023, month: 12 },
    endDate: { year: 2026, month: 11 },
    highlights: [
      "Advised HQ’s software team on updating the internal repair app, and shot and edited internal company videos.",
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
