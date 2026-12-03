export type SocialProfileName =
  "GitHub" | "LinkedIn" | "Wellfound" | "Instagram";

type SocialProfile = {
  name: SocialProfileName;
  url: string;
};

const socialProfiles: readonly SocialProfile[] = [
  { name: "GitHub", url: "https://github.com/apdesch" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/apdesch" },
  { name: "Wellfound", url: "https://wellfound.com/apdesch" },
  { name: "Instagram", url: "https://www.instagram.com/myroommatetotoro_/" },
];

export default socialProfiles;
