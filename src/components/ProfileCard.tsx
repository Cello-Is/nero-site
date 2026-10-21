"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Chip } from "@/components/Chip";
import { STATUS_CHIPS, NERO } from "@/lib/config";

type Activity = {
  id: string;
  name: string;
  type: number;
  state?: string;
  details?: string;
  application_id?: string;
  assets?: { large_image?: string };
};

type Presence = {
  discord_user: {
    id: string;
    username: string;
    display_name: string;
    global_name: string;
    avatar: string;
  };
  discord_status: "online" | "idle" | "dnd" | "offline";
  activities: Activity[];
  spotify:
    | {
        song: string;
        artist: string;
        album: string;
        album_art_url: string;
        timestamps: { start: number; end: number };
      }
    | null;
  active_on_discord_mobile: boolean;
  active_on_discord_desktop: boolean;
  active_on_discord_web: boolean;
};

const STATUS_COLOR: Record<Presence["discord_status"], string> = {
  online: "bg-emerald-400",
  idle: "bg-amber-400",
  dnd: "bg-red-400",
  offline: "bg-white/25",
};

const STATUS_RING: Record<Presence["discord_status"], string> = {
  online: "bg-emerald-400/50",
  idle: "bg-amber-400/50",
  dnd: "bg-red-400/50",
  offline: "bg-white/20",
};

function avatarUrl(u: Presence["discord_user"], size = 256) {
  if (!u.avatar) return "https://cdn.discordapp.com/embed/avatars/0.png";
  return `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=${size}`;
}

function gameImage(a: Activity): string | null {
  if (!a.application_id || !a.assets?.large_image) return null;
  const img = a.assets.large_image;
  if (img.startsWith("mp:")) return null;
  return `https://cdn.discordapp.com/app-assets/${a.application_id}/${img}.png`;
}

function hueFromId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 31 + id.charCodeAt(i)) | 0;
  }
  return Math.abs(h) % 360;
}

function accountYear(id: string): string {
  try {
    const ms = Number(BigInt(id) >> 22n) + 1420070400000;
    return String(new Date(ms).getFullYear());
  } catch {
    return "—";
  }
}

function clientLabel(p: Presence): string | null {
  if (p.active_on_discord_desktop) return "desktop";
  if (p.active_on_discord_mobile) return "mobile";
  if (p.active_on_discord_web) return "web";
  return null;
}

function VerifiedBadge() {
  return (
    <svg viewBox="0 0 16 16" className="size-[18px] text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.4)] shrink-0" fill="currentColor" aria-hidden>
      <path d="M8 0.8l1.8 1.6 2.4-.2.6 2.4 2 1.4-.8 2.3.8 2.3-2 1.4-.6 2.4-2.4-.2L8 15.2l-1.8-1.6-2.4.2-.6-2.4-2-1.4.8-2.3-.8-2.3 2-1.4.6-2.4 2.4.2L8 .8z" />
      <path d="M4.8 8.4l2 2 4-4.5" stroke="#0e0e0e" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MonoDot() {
  return <span className="mx-1.5 inline-block size-[3px] rounded-full bg-white/20 align-middle" />;
}

export function ProfileCard() {
  const [p, setP] = useState<Presence | null>(null);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const tick = async () => {
      try {
        const r = await fetch("/api/presence", { cache: "no-store" });
        if (!r.ok) return;
        const d = await r.json();
        if (!cancelled) setP(d);
      } catch {}
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => { cancelled = true; window.clearInterval(id); };
  }, []);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const id = p?.discord_user.id ?? "0";
  const hue = hueFromId(id);
  const custom = p?.activities.find((a) => a.type === 4);
  const game = p?.activities.find((a) => a.type !== 4 && a.type !== 2);
  const img = game ? gameImage(game) : null;
  const status = p?.discord_status ?? "offline";
  const client = p ? clientLabel(p) : null;

  const sp = p?.spotify ?? null;
  const spDuration = sp ? Math.max(1, sp.timestamps.end - sp.timestamps.start) : 0;
  const spElapsed = sp && now
    ? Math.max(0, Math.min(spDuration, now - sp.timestamps.start))
    : 0;
  const spPct = spDuration ? (spElapsed / spDuration) * 100 : 0;

  const fmt = (ms: number) => {
    const t = Math.floor(ms / 1000);
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mouse-x", `${x}px`);
    el.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div className="relative group perspective-1000">
      {/* ambient glow behind card */}
      <div 
        className="absolute -inset-1 rounded-2xl opacity-30 blur-2xl transition-opacity duration-700 group-hover:opacity-50 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, hsla(${hue}, 60%, 50%, 0.4), transparent 60%)`
        }}
      />

      <div
        onPointerMove={handlePointerMove}
        className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0e0e0e] transition-colors duration-300"
        style={{ ["--mouse-x" as any]: "50%", ["--mouse-y" as any]: "50%" }}
      >
        {/* banner */}
        <div className="relative h-36 sm:h-48 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(circle at 78% 28%, hsla(${hue}, 55%, 55%, 0.38), transparent 55%),
                radial-gradient(circle at 18% 72%, hsla(${(hue + 40) % 360}, 50%, 45%, 0.28), transparent 60%),
                linear-gradient(140deg, hsl(${hue}, 22%, 14%), hsl(${(hue + 30) % 360}, 18%, 8%))
              `,
            }}
          />
          
          <Image
            src="/profile-bg.jpg"
            alt="Profile background"
            fill
            priority
            className="object-cover object-center scale-105 transition-transform duration-[10s] ease-out group-hover:scale-110"
          />
          
          {/* interactive spotlight for desktop */}
          <div 
            className="absolute inset-0 hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-overlay"
            style={{
              background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.15), transparent 40%)`
            }}
          />

          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0e0e0e] via-[#0e0e0e]/90 to-transparent" />

          <div className="absolute left-4 top-4 flex items-center gap-1.5 opacity-80">
            <span className="font-serif text-lg italic leading-none text-white/90 drop-shadow-md">n</span>
            <span className="font-mono text-[0.6rem] tracking-[0.25em] text-white/50 drop-shadow-md">NERO</span>
          </div>
        </div>

        <div className="px-5 pb-5 sm:px-6 sm:pb-6">
          {/* avatar */}
          <div className="relative -mt-16 sm:-mt-20 flex items-end gap-4 z-10">
            <div className="relative shrink-0 group/avatar">
              {/* spinning ring on hover */}
              <div className="absolute -inset-[3px] rounded-full opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(255,255,255,0.6)_360deg)] animate-spin" style={{ animationDuration: '2.5s' }} />
              </div>
              
              {/* ping ring */}
              <span
                className={`absolute inset-0 -m-1 rounded-full ${STATUS_RING[status]} animate-ping opacity-25`}
                aria-hidden
              />
              
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p ? avatarUrl(p.discord_user) : "https://cdn.discordapp.com/embed/avatars/0.png"}
                alt="discord avatar"
                className="relative size-24 rounded-full border-[5px] border-[#0e0e0e] object-cover sm:size-28 bg-[#1a1a1a]"
              />
              
              {/* status dot */}
              <span
                className={`absolute bottom-1 right-1 size-4 rounded-full border-[3px] border-[#0e0e0e] ${STATUS_COLOR[status]} shadow-[0_0_8px_rgba(0,0,0,0.6)]`}
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {p?.discord_user.display_name ?? "nero"}
              </h1>
              <VerifiedBadge />
            </div>
            <p className="font-mono text-[0.7rem] text-white/45 flex items-center flex-wrap gap-y-1">
              <span>@{p?.discord_user.username ?? "nerologs"}</span>
              <MonoDot />
              <span className="text-white/60 capitalize">{status}</span>
              {client && (
                <>
                  <MonoDot />
                  <span className="text-white/40">{client}</span>
                </>
              )}
              <MonoDot />
              <span className="text-white/40">since {accountYear(id)}</span>
            </p>
          </div>

          {/* bio dipindah ke dalam kartu */}
          <p className="mt-4 text-[15px] leading-relaxed text-white/65 border-l-2 border-white/[0.1] pl-3.5 py-0.5">
            {NERO.bio}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {STATUS_CHIPS.map((s) => (
              <Chip key={s.label} tone={s.tone}>
                {s.label}
              </Chip>
            ))}
          </div>

          {custom?.state && (
            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-white/[0.04] bg-white/[0.015] p-3">
              <svg viewBox="0 0 16 16" className="size-4 mt-0.5 shrink-0 text-white/30" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 8a6 6 0 11-12 0 6 6 0 0112 0z" />
                <path d="M5.5 6.5h5M5.5 9.5h3" />
              </svg>
              <p className="text-xs leading-relaxed text-white/65">
                {custom.state}
              </p>
            </div>
          )}

          {sp && (
            <div className="mt-3 flex items-center gap-3 rounded-lg border border-white/[0.04] bg-white/[0.015] p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sp.album_art_url}
                alt={sp.album}
                className="size-12 shrink-0 rounded-md object-cover shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
              />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[0.55rem] uppercase tracking-wider text-emerald-400/80">
                    spotify
                  </span>
                </div>
                <span className="truncate text-xs font-medium text-white/90">{sp.song}</span>
                <span className="truncate text-[0.65rem] text-white/45">{sp.artist}</span>
                <div className="mt-0.5 flex items-center gap-2">
                  <span className="font-mono text-[0.6rem] tabular-nums text-white/35">
                    {fmt(spElapsed)}
                  </span>
                  <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="absolute inset-y-0 left-0 bg-white/60 transition-[width] duration-1000 ease-linear"
                      style={{ width: `${spPct}%` }}
                    />
                  </div>
                  <span className="font-mono text-[0.6rem] tabular-nums text-white/35">
                    {fmt(spDuration)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {!sp && game && (
            <div className="mt-3 flex items-center gap-3 rounded-lg border border-white/[0.04] bg-white/[0.015] p-3">
              {img ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={img} alt="" className="size-10 rounded-md object-cover shadow-[0_4px_12px_rgba(0,0,0,0.3)]" />
              ) : (
                <span className="size-10 rounded-md bg-white/[0.06]" />
              )}
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="font-mono text-[0.55rem] uppercase tracking-wider text-white/35">
                  playing
                </span>
                <span className="truncate text-xs font-medium text-white/85">{game.name}</span>
                {(game.details || game.state) && (
                  <span className="truncate font-mono text-[0.6rem] text-white/40">
                    {[game.details, game.state].filter(Boolean).join(" · ")}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
