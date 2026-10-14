const LANYARD_ID = "1472428955960217620";
const URL = `https://api.lanyard.rest/v1/users/${LANYARD_ID}`;

export type LanyardSpotify = {
  song: string;
  artist: string;
  album: string;
  album_art_url: string;
  track_id: string;
  timestamps: { start: number; end: number };
};

export type LanyardActivity = {
  id: string;
  name: string;
  type: number;
  state?: string;
  details?: string;
  application_id?: string;
  assets?: {
    large_image?: string;
    large_text?: string;
    small_image?: string;
    small_text?: string;
  };
  timestamps?: { start?: number; end?: number };
};

export type LanyardData = {
  discord_user: {
    id: string;
    username: string;
    display_name: string;
    global_name: string;
    avatar: string;
  };
  discord_status: "online" | "idle" | "dnd" | "offline";
  listening_to_spotify: boolean;
  spotify: LanyardSpotify | null;
  activities: LanyardActivity[];
  active_on_discord_mobile: boolean;
  active_on_discord_desktop: boolean;
  active_on_discord_web: boolean;
};

export type LanyardResult =
  | { ok: true; data: LanyardData }
  | { ok: false; error: string };

export async function getPresence(): Promise<LanyardResult> {
  try {
    const r = await fetch(URL, { next: { revalidate: 30 } });
    if (!r.ok) return { ok: false, error: `upstream ${r.status}` };
    const j = await r.json();
    if (!j.success || !j.data) return { ok: false, error: "lanyard returned no data" };
    return { ok: true, data: j.data as LanyardData };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "unknown" };
  }
}

export function avatarUrl(user: LanyardData["discord_user"], size = 128) {
  if (!user.avatar) return `https://cdn.discordapp.com/embed/avatars/0.png`;
  return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=${size}`;
}
