const BASE = "https://ws.audioscrobbler.com/2.0/";
const USER = process.env.LASTFM_USERNAME ?? "nerologs";
const KEY = process.env.LASTFM_API_KEY ?? "";

export type Period = "7day" | "1month" | "3month" | "6month" | "12month" | "overall";

export type TopTrack = {
  name: string;
  artist: string;
  playcount: number;
  url: string;
  image: string;
};

export type TopArtist = {
  name: string;
  playcount: number;
  url: string;
  image: string;
};

export type TopAlbum = {
  name: string;
  artist: string;
  playcount: number;
  url: string;
  image: string;
};

export type UserInfo = {
  playcount: number;
  registered: string;
  name: string;
};

async function call<T>(method: string, params: Record<string, string> = {}): Promise<T> {
  const qs = new URLSearchParams({
    method,
    user: USER,
    api_key: KEY,
    format: "json",
    ...params,
  });
  const r = await fetch(`${BASE}?${qs}`, { next: { revalidate: 300 } });
  if (!r.ok) throw new Error(`lastfm ${r.status}`);
  return (await r.json()) as T;
}

function pickImage(images: { size: string; "#text": string }[] | undefined): string {
  if (!images) return "";
  const PLACEHOLDER = "2a96cbd8b46e442fc41c2b86b821562f";
  const bySize = (s: string) => images.find((i) => i.size === s)?.["#text"] ?? "";
  const url = bySize("extralarge") || bySize("large") || bySize("medium") || "";
  if (!url || url.includes(PLACEHOLDER)) return "";
  return url;
}

export async function getTopTracks(period: Period = "1month", limit = 12): Promise<TopTrack[]> {
  const j = await call<any>("user.gettoptracks", { period, limit: String(limit) });
  return (j.toptracks?.track ?? []).map((t: any) => ({
    name: t.name,
    artist: t.artist?.name ?? t.artist?.["#text"] ?? "",
    playcount: Number(t.playcount) || 0,
    url: t.url,
    image: pickImage(t.image),
  }));
}

export async function getTopArtists(period: Period = "1month", limit = 12): Promise<TopArtist[]> {
  const j = await call<any>("user.gettopartists", { period, limit: String(limit) });
  return (j.topartists?.artist ?? []).map((a: any) => ({
    name: a.name,
    playcount: Number(a.playcount) || 0,
    url: a.url,
    image: pickImage(a.image),
  }));
}

export async function getTopAlbums(period: Period = "1month", limit = 12): Promise<TopAlbum[]> {
  const j = await call<any>("user.gettopalbums", { period, limit: String(limit) });
  return (j.topalbums?.album ?? []).map((a: any) => ({
    name: a.name,
    artist: a.artist?.name ?? a.artist?.["#text"] ?? "",
    playcount: Number(a.playcount) || 0,
    url: a.url,
    image: pickImage(a.image),
  }));
}

export async function getUserInfo(): Promise<UserInfo | null> {
  try {
    const j = await call<any>("user.getinfo");
    if (!j.user) return null;
    return {
      playcount: Number(j.user.playcount) || 0,
      registered: j.user.registered?.["#text"] ?? "",
      name: j.user.name ?? USER,
    };
  } catch {
    return null;
  }
}
