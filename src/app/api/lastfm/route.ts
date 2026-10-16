import { NextResponse } from "next/server";
import { getTopTracks, getTopArtists, getTopAlbums, getUserInfo, type Period } from "@/lib/lastfm";

const PERIODS: Period[] = ["7day", "1month", "3month", "6month", "12month", "overall"];

export async function GET(req: Request) {
  const url = new URL(req.url);
  const kind = url.searchParams.get("kind") ?? "tracks";
  const rawPeriod = (url.searchParams.get("period") ?? "1month") as Period;
  const period = PERIODS.includes(rawPeriod) ? rawPeriod : "1month";

  try {
if (kind === "info") {
  const info = await getUserInfo();
  if (info) {
    const year = info.registered
      ? String(new Date(Number(info.registered) * 1000).getFullYear())
      : "—";
    return NextResponse.json({ info: { ...info, registered: year } });
  }
  return NextResponse.json({ info: null });
}
    if (kind === "artists") return NextResponse.json({ items: await getTopArtists(period) });
    if (kind === "albums") return NextResponse.json({ items: await getTopAlbums(period) });
    return NextResponse.json({ items: await getTopTracks(period) });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "unknown";
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}
