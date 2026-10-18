import { PageLabel } from "@/components/PageLabel";
import { FEATURED_PROJECT, PAST_PROJECTS } from "@/lib/config";

export const metadata = { title: "projects · nero" };

export default function Projects() {
  return (
    <main id="main" className="mx-auto flex min-h-[100dvh] w-full max-w-[680px] flex-col gap-8 px-5 py-12 sm:px-8 sm:py-16">
      <PageLabel
        label="my work"
        title="projects"
        subtitle="things i've built or helped build. more coming."
      />

      <section className="flex flex-col gap-2">
        <span className="font-mono text-xs text-white/55">— featured</span>
        <a
          href={FEATURED_PROJECT.href ?? "#"}
          target={FEATURED_PROJECT.href ? "_blank" : undefined}
          rel="noreferrer"
          className="group flex flex-col overflow-hidden rounded-lg border border-white/[0.06] bg-white/[0.015] transition-colors hover:border-white/[0.14]"
        >
          {FEATURED_PROJECT.image ? (
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-white/[0.03]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FEATURED_PROJECT.image}
                alt={FEATURED_PROJECT.name}
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
          ) : (
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.06]">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 30% 25%, rgba(255,140,180,0.18) 0%, transparent 55%), radial-gradient(circle at 75% 70%, rgba(120,90,200,0.12) 0%, transparent 55%), linear-gradient(135deg, #12121a 0%, #0e0e0e 100%)",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
                  backgroundSize: "160px 160px",
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-md border border-white/[0.10] bg-white/[0.03]">
                  <span className="text-lg text-white/80">✦</span>
                </div>
                <span className="text-3xl font-semibold tracking-tight text-white/95">
                  Noisy<span className="text-white/35">.</span>
                </span>
                <span className="font-mono text-[0.6rem] tracking-[0.3em] text-white/35">
                  DISCORD BOT · DASHBOARD
                </span>
              </div>
            </div>
          )}
          <div className="flex flex-col gap-2 p-4">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-base font-medium lowercase">{FEATURED_PROJECT.name}</h2>
              <span className="font-mono text-xs tabular-nums text-white/40">
                {FEATURED_PROJECT.year}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              {FEATURED_PROJECT.description}
            </p>
            {FEATURED_PROJECT.tags && (
              <div className="mt-1 flex flex-wrap gap-1.5">
                {FEATURED_PROJECT.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[0.6rem] text-white/45"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
            {FEATURED_PROJECT.href && (
              <span className="mt-2 flex items-center gap-1 font-mono text-[0.65rem] text-white/45 transition-colors group-hover:text-white/80">
                view project
                <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </div>
        </a>
      </section>

      <section className="flex flex-col gap-2">
        <span className="font-mono text-xs text-white/55">— past</span>
        <ul className="flex flex-col gap-2">
          {PAST_PROJECTS.map((p) => (
            <li key={p.name}>
              {p.href ? (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-md border border-white/[0.06] bg-white/[0.015] px-4 py-3 transition-colors hover:border-white/[0.14] hover:bg-white/[0.03]"
                >
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-sm lowercase text-white/80 transition-colors group-hover:text-white">{p.name}</span>
                    <span className="truncate text-xs text-white/45">{p.description}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="font-mono text-xs tabular-nums text-white/40">{p.year}</span>
                    <svg viewBox="0 0 16 16" className="size-3 text-white/25 transition-colors group-hover:text-white/60" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4 8h8M8.5 4.5L12 8l-3.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </a>
              ) : (
                <div className="flex items-center justify-between gap-4 rounded-md border border-white/[0.06] bg-white/[0.015] px-4 py-3">
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-sm lowercase text-white/80">{p.name}</span>
                    <span className="truncate text-xs text-white/45">{p.description}</span>
                  </div>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-white/40">{p.year}</span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
