"use client";

import { useEffect, useState } from "react";

type Spotify = {
  song: string;
  artist: string;
  album: string;
  album_art_url: string;
  track_id: string;
  timestamps: { start: number; end: number };
};

type State = {
  listening: boolean;
  spotify: Spotify | null;
};

export function NowPlaying() {
  const [state, setState] = useState<State | null>(null);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const tick = async () => {
      try {
        const r = await fetch("/api/presence", { cache: "no-store" });
        if (!r.ok) return;
        const d = await r.json();
        if (cancelled) return;
        setState({
          listening: !!d.listening_to_spotify,
          spotify: d.spotify ?? null,
        });
      } catch {}
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => { cancelled = true; window.clearInterval(id); };
  }, []);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!state) {
    return (
      <div className="rounded-md border border-white/[0.06] bg-white/[0.015] p-4">
        <span className="font-mono text-xs text-white/35">loading…</span>
      </div>
    );
  }

  if (!state.listening || !state.spotify) {
    return (
      <div className="rounded-md border border-white/[0.06] bg-white/[0.015] p-4 text-center">
        <span className="font-mono text-xs text-white/40">nothing playing right now</span>
      </div>
    );
  }

  const s = state.spotify;
  const start = s.timestamps.start;
  const end = s.timestamps.end;
  const duration = Math.max(1, end - start);
  const elapsed = now === null ? 0 : Math.max(0, Math.min(duration, now - start));
  const pct = (elapsed / duration) * 100;

  const fmt = (ms: number) => {
    const total = Math.floor(ms / 1000);
    const m = Math.floor(total / 60);
    const sec = total % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <a
      href={`https://open.spotify.com/track/${s.track_id}`}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-4 rounded-md border border-white/[0.06] bg-white/[0.015] p-3 transition-colors hover:border-white/[0.12] hover:bg-white/[0.03]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={s.album_art_url}
        alt={s.album}
        className="size-16 shrink-0 rounded-sm object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate text-sm text-white/90">{s.song}</span>
        </div>
        <span className="truncate text-xs text-white/50">{s.artist}</span>
        <div className="mt-1 flex items-center gap-2">
          <span className="font-mono text-[0.65rem] tabular-nums text-white/40">
            {fmt(elapsed)}
          </span>
          <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className="absolute inset-y-0 left-0 bg-white/50"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="font-mono text-[0.65rem] tabular-nums text-white/40">
            {fmt(duration)}
          </span>
        </div>
      </div>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/[0.08] text-white/55 group-hover:text-white/90">
        <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </a>
  );
}
