export const NERO = {
  brand: "nero",
  username: "@nerologs",
  role: "Developer",
  bio: "locked in",
  roblox: "NeroToNoms",
  robloxUserId: "7421838929",
  timezone: "Asia/Makassar",
  email: "marceljelz855@gmail.com",
} as const;

export type Status = {
  label: string;
  tone: "live" | "default" | "accent";
  href?: string;
};

export const STATUS_CHIPS: Status[] = [
  { label: "open to collabs", tone: "live" },
  { label: "gmt+8", tone: "default" },
  { label: "nero", tone: "accent" },
];

export type Connection = {
  label: string;
  handle: string;
  href: string;
  verified?: boolean;
};

export const CONNECTIONS: Connection[] = [
  { label: "Discord",   handle: "nerologs",           href: "https://discord.com/users/1472428955960217620",  verified: true },
  { label: "GitHub",    handle: "Cello-Is",           href: "https://github.com/Cello-Is",                    verified: true },
  { label: "Instagram", handle: "celpr_",             href: "https://instagram.com/celpr_" },
  { label: "Spotify",   handle: "nerologs",           href: "https://open.spotify.com/user/fhkqjhbf85lanhoe3n0w6mu2m" },
  { label: "Riot",      handle: "Ner#gosh",           href: "https://tracker.gg/valorant/profile/riot/Ner%23gosh/overview" },
  { label: "Roblox",    handle: "NeroToNoms",         href: "https://www.roblox.com/users/7421838929/profile" },
  { label: "Email",     handle: "marceljelz855@gmail.com", href: "mailto:marceljelz855@gmail.com" },
];

export const SKILLS = {
  languages:  ["TypeScript", "JavaScript", "Python", "Lua", "C++"],
  frameworks: ["Next.js", "React", "TailwindCSS", "Node.js", "Three.js"],
  tools:      ["Git", "GitHub", "Vercel", "Docker", "VS Code", "Termux"],
} as const;

export type Project = {
  name: string;
  year: string;
  description: string;
  href?: string;
  image?: string;
  tags?: string[];
};

export const FEATURED_PROJECT: Project = {
  name: "noisy",
  year: "2026",
  description: "discord bot + dashboard. ai, music, games — a friendly bot from your neighborhood.",
  href: "https://noisybot.vercel.app",
  tags: ["typescript", "discord.js", "next.js", "drizzle", "groq"],
};

export const PAST_PROJECTS: Project[] = [
  {
    name: "nero",
    year: "2026",
    description: "this site. rebuilt from a phone, in termux.",
    href: "https://github.com/Cello-Is/nero-site",
  },
];
