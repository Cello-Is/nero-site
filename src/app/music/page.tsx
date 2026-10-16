"use client";

import { useEffect, useState } from "react";
import { PageLabel } from "@/components/PageLabel";
import { NowPlaying } from "@/components/NowPlaying";

type Period = "7day" | "1month" | "3month" | "6month" | "12month" | "overall";
type Tab = "now" | "tracks" | "artists" | "albums" | "stats";

const PERIODS: { value: Period; label: string }[] = [
  { value: "7day", label: "7d" },
  { value: "1month", label: "1m" },
  { value: "3month", label: "3m" },
  { value: "6month", label: "6m" },
  { value: "12month", label: "1y" },
  { value: "overall", label: "all" },
];

const TABS: { value: Tab; label: string }[] = [
  { value: "now", label: "now" },
  { value: "tracks", label: "tracks" },
  { value: "artists", label: "artists" },
  { value: "albums", label: "albums" },
  { value: "stats", label: "stats" },
];

type Item = {
  name: string;
  artist?: string;
  playcount: number;
  url: string;
  image: string;
};

function Tile({ item, rank }: { item: Item; rank: number }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noreferrer"
      className="group relative flex flex-col gap-2 overflow-hidden rounded-md border border-white/[0.06] bg-white/[0.015] p-2 transition-colors hover:border-white/[0.14]"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-sm bg-white/[0.03]">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt=""
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-white/20">
            {rank}
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-0.5 px-0.5">
        <span className="truncate text-xs text-white/85">{item.name}</span>
        {item.artist && (
          <span className="truncate font-mono text-[0.6rem] text-white/45">{item.artist}</span>
        )}
        <span className="font-mono text-[0.55rem] tabular-nums text-white/30">
          {item.playcount} plays
        </span>
      </div>
    </a>
  );
}

export default function Music() {
  const [tab, setTab] = useState<Tab>("now");
  const [period, setPeriod] = useState<Period>("1month");
  const [items, setItems] = useState<Item[] | null>(null);
  const [info, setInfo] = useState<{ playcount: number; registered: string; name: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (tab === "now") return;
    let cancelled = false;
    setItems(null);
    setError(null);

    const fetchData = async () => {
      try {
        if (tab === "stats") {
          const r = await fetch("/api/lastfm?kind=info", { cache: "no-store" });
          if (!r.ok) throw new Error(`http ${r.status}`);
          const d = await r.json();
          if (!cancelled) setInfo(d.info);
        } else {
          const kind = tab === "tracks" ? "tracks" : tab === "artists" ? "artists" : "albums";
          const r = await fetch(`/api/lastfm?kind=${kind}&period=${period}`, { cache: "no-store" });
          if (!r.ok) throw new Error(`http ${r.status}`);
          const d = await r.json();
          if (!cancelled) setItems(d.items ?? []);
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "failed");
      }
    };

    fetchData();
    return () => { cancelled = true; };
  }, [tab, period]);

  return (
    <main id="main" className="mx-auto flex min-h-[100dvh] w-full max-w-[680px] flex-col gap-8 px-5 py-12 sm:px-8 sm:py-16">
      <PageLabel
        label="my taste"
        title="music"
        subtitle="live from spotify and last.fm."
      />

      {/* tab row */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.06] pb-3">
        {TABS.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => setTab(t.value)}
            className={
              "rounded-full px-3 py-1 font-mono text-[0.65rem] tracking-wide transition-colors " +
              (tab === t.value
                ? "bg-white/[0.08] text-white/90"
                : "text-white/40 hover:text-white/70")
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* period selector — only for top lists */}
      {(tab === "tracks" || tab === "artists" || tab === "albums") && (
        <div className="flex flex-wrap items-center gap-1">
          {PERIODS.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => setPeriod(p.value)}
              className={
                "rounded-md border px-2 py-0.5 font-mono text-[0.6rem] transition-colors " +
                (period === p.value
                  ? "border-white/[0.20] text-white/85"
                  : "border-white/[0.06] text-white/35 hover:text-white/70")
              }
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      {/* content */}
      {tab === "now" && <NowPlaying />}

      {tab === "stats" && info && (
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-md border border-white/[0.06] bg-white/[0.015] p-4">
            <span className="font-mono text-[0.55rem] uppercase tracking-widest text-white/35">scrobbles</span>
            <p className="mt-1 text-2xl font-bold tabular-nums">{info.playcount.toLocaleString()}</p>
          </div>
          <div className="rounded-md border border-white/[0.06] bg-white/[0.015] p-4">
            <span className="font-mono text-[0.55rem] uppercase tracking-widest text-white/35">member since</span>
            <p className="mt-1 text-2xl font-bold tabular-nums">{info.registered}</p>
          </div>
          <div className="col-span-2 rounded-md border border-white/[0.06] bg-white/[0.015] p-4">
            <span className="font-mono text-[0.55rem] uppercase tracking-widest text-white/35">username</span>
            <p className="mt-1 text-sm text-white/85">{info.name}</p>
          </div>
        </div>
      )}

      {tab === "stats" && !info && !error && (
        <div className="rounded-md border border-white/[0.06] bg-white/[0.015] p-4 text-center">
          <span className="font-mono text-xs text-white/40">loading…</span>
        </div>
      )}

      {(tab === "tracks" || tab === "artists" || tab === "albums") && (
        <>
          {error && (
            <div className="rounded-md border border-white/[0.06] bg-white/[0.015] p-4 text-center">
              <span className="font-mono text-xs text-white/40">couldn&apos;t load: {error}</span>
            </div>
          )}
          {!error && items === null && (
            <div className="rounded-md border border-white/[0.06] bg-white/[0.015] p-4 text-center">
              <span className="font-mono text-xs text-white/40">loading…</span>
            </div>
          )}
          {!error && items && items.length === 0 && (
            <div className="rounded-md border border-white/[0.06] bg-white/[0.015] p-4 text-center">
              <span className="font-mono text-xs text-white/40">nothing here yet</span>
            </div>
          )}
          {!error && items && items.length > 0 && (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {items.map((it, i) => (
                <Tile key={`${it.name}-${i}`} item={it} rank={i + 1} />
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
