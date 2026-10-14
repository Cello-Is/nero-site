"use client";

import { useEffect, useState } from "react";

type Activity = {
  id: string;
  name: string;
  type: number;
  state?: string;
  details?: string;
  application_id?: string;
  assets?: { large_image?: string; large_text?: string };
};

type User = {
  id: string;
  username: string;
  display_name: string;
  global_name: string;
  avatar: string;
};

type Presence = {
  discord_user: User;
  discord_status: "online" | "idle" | "dnd" | "offline";
  activities: Activity[];
  spotify: { song: string; artist: string } | null;
};

const STATUS_COLOR: Record<Presence["discord_status"], string> = {
  online: "bg-emerald-400",
  idle: "bg-amber-400",
  dnd: "bg-red-400",
  offline: "bg-white/25",
};

function avatarUrl(u: User) {
  if (!u.avatar) return "https://cdn.discordapp.com/embed/avatars/0.png";
  return `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=64`;
}

function gameImage(a: Activity): string | null {
  if (!a.application_id || !a.assets?.large_image) return null;
  const img = a.assets.large_image;
  if (img.startsWith("mp:")) return null;
  return `https://cdn.discordapp.com/app-assets/${a.application_id}/${img}.png`;
}

export function LiveStatus() {
  const [p, setP] = useState<Presence | null>(null);
  const [err, setErr] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const tick = async () => {
      try {
        const r = await fetch("/api/presence", { cache: "no-store" });
        if (!r.ok) { if (!cancelled) setErr(true); return; }
        const d = await r.json();
        if (!cancelled) { setP(d); setErr(false); }
      } catch { if (!cancelled) setErr(true); }
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => { cancelled = true; window.clearInterval(id); };
  }, []);

  if (err) return null;
  if (!p) {
    return (
      <div className="rounded-md border border-white/[0.06] bg-white/[0.015] p-3">
        <span className="font-mono text-xs text-white/35">loading presence…</span>
      </div>
    );
  }

  const u = p.discord_user;
  const custom = p.activities.find((a) => a.type === 4);
  const game = p.activities.find((a) => a.type !== 4 && a.type !== 2);
  const img = game ? gameImage(game) : null;

  return (
    <div className="rounded-md border border-white/[0.06] bg-white/[0.015] p-3">
      <div className="flex items-center gap-3">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarUrl(u)}
            alt={u.display_name}
            className="size-9 rounded-full object-cover"
          />
          <span
            className={`absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-bg ${STATUS_COLOR[p.discord_status]}`}
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm text-white/85">{u.display_name}</span>
          <span className="truncate font-mono text-[0.65rem] text-white/40">
            @{u.username} · {p.discord_status}
          </span>
        </div>
      </div>

      {custom?.state && (
        <p className="mt-2.5 text-xs leading-relaxed text-white/55">
          {custom.state}
        </p>
      )}

      {p.spotify && (
        <div className="mt-2.5 flex items-center gap-2 border-t border-white/[0.04] pt-2.5">
          <span className="font-mono text-[0.6rem] uppercase tracking-wider text-emerald-300/70">
            spotify
          </span>
          <span className="truncate text-xs text-white/55">
            {p.spotify.song} — {p.spotify.artist}
          </span>
        </div>
      )}

      {game && !p.spotify && (
        <div className="mt-2.5 flex items-center gap-2 border-t border-white/[0.04] pt-2.5">
          {img ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={img} alt="" className="size-5 rounded-sm object-cover" />
          ) : (
            <span className="size-5 rounded-sm bg-white/[0.06]" />
          )}
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-xs text-white/60">{game.name}</span>
            {(game.details || game.state) && (
              <span className="truncate font-mono text-[0.6rem] text-white/35">
                {[game.details, game.state].filter(Boolean).join(" · ")}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
