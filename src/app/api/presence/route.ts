import { NextResponse } from "next/server";
import { getPresence } from "@/lib/lanyard";

export async function GET() {
  const result = await getPresence();
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 502 });
  }
  return NextResponse.json(result.data);
}
