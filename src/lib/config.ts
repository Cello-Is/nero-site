export const NERO = {
  brand: "nero",
  username: "@nerolog",
  role: "Developer",
  bio: "tapped in",
  roblox: "NeroToNoms",
  robloxUserId: "7421838929",
  timezone: "Asia/Jakarta",
  email: "hello@nerolog.dev",
} as const;

export type Status = {
  label: string;
  tone: "live" | "default" | "accent";
  href?: string;
};

export const STATUS_CHIPS: Status[] = [
  { label: "open to collabs", tone: "live" },
  { label: "gmt+7", tone: "default" },
  { label: "nero", tone: "accent" },
];

export type Connection = {
  label: string;
  handle: string;
  href: string;
  verified?: boolean;
};

export const CONNECTIONS: Connection[] = [
  { label: "Discord",   handle: "nerolog",            href: "https://discord.com/users/000000000000000000", verified: true },
  { label: "GitHub",    handle: "nerolog",            href: "https://github.com/nerolog",                   verified: true },
  { label: "Telegram",  handle: "nerolog",            href: "https://t.me/nerolog" },
  { label: "Spotify",   handle: "nerolog",            href: "https://open.spotify.com/user/nerolog" },
  { label: "Riot",      handle: "NERO#0000",          href: "https://tracker.gg/valorant/profile/riot/NERO%230000" },
  { label: "Roblox",    handle: "NeroToNoms",         href: "https://www.roblox.com/users/7421838929/profile" },
  { label: "Email",     handle: "hello@nerolog.dev",  href: "mailto:hello@nerolog.dev" },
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
};

export const FEATURED_PROJECT: Project = {
  name: "nero",
  year: "2025",
  description: "personal site. rebuild in progress.",
};

export const PAST_PROJECTS: Project[] = [
  { name: "placeholder-1", year: "2024", description: "replace with your project." },
  { name: "placeholder-2", year: "2023", description: "replace with your project." },
];
