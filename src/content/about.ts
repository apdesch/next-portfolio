type SkillGroup = {
  heading: string;
  skills: readonly string[];
};

type About = {
  bio: readonly string[];
  skillGroups: readonly SkillGroup[];
};

const about: About = {
  bio: [
    "Frontend engineer and designer with more than nine years of experience at startups. I build component-based applications with a focus on performance, reliability and accessibility, and I write the tests that keep them stable. At Kapwing I built core features of a browser-based video editor that grew to 100,000 daily active users. I recently built Remove Silence with Claude Code: an open-source editor using Next.js, React, TypeScript, Web Audio, WebCodecs, Canvas and Web Workers.",
    "I also work as a freelance videographer and editor, so I build creative tools with a real understanding of the people who use them.",
    "I'm now looking for my next engineering role.",
  ],
  skillGroups: [
    {
      heading: "Languages",
      skills: ["TypeScript", "JavaScript", "Python"],
    },
    {
      heading: "Frontend",
      skills: [
        "React",
        "Next.js",
        "Tailwind CSS",
        "Radix UI",
        "Component libraries",
      ],
    },
    {
      heading: "Browser & Media",
      skills: ["Canvas", "Web Audio", "WebCodecs", "Web Workers", "ffmpeg"],
    },
    {
      heading: "Backend & Data",
      skills: ["Node.js", "Django", "MongoDB", "AWS"],
    },
    {
      heading: "Testing",
      skills: ["Vitest", "Playwright", "Cypress"],
    },
    {
      heading: "Tools",
      skills: ["Git", "Figma", "Adobe Photoshop"],
    },
    {
      heading: "Video",
      skills: [
        "DaVinci Resolve",
        "Color grading",
        "Cinematography",
        "Video editing",
      ],
    },
  ],
};

export default about;
