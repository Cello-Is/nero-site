import { NextResponse } from "next/server";
import { NERO } from "@/lib/config";

// Re-fetches the current 2D avatar PNG URL from Roblox's thumbnails API.
// Requires RBX_KEY env var (Open Cloud API key, scope thumbnails:read).
// Caches for 1 hour so a busy page doesn't hammer the API.


export async function GET() {
  const key = process.env.RBX_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "RBX_KEY not configured" },
      { status: 500 }
    );
  }

  try {
    const url = `https://thumbnails.roblox.com/v1/users/avatar?userIds=${NERO.robloxUserId}&size=720x720&format=Png&isCircular=false`;
    const r = await fetch(url, {
      headers: { "x-api-key": key },
      next: { revalidate: 3600 },
    });
    const j = await r.json();
    const entry = j?.data?.[0];
    if (!entry || entry.state !== "Completed") {
      return NextResponse.json(
        { error: "avatar not ready", detail: entry },
        { status: 502 }
      );
    }
    return NextResponse.json({ url: entry.imageUrl });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
