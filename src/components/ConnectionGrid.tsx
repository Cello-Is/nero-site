import { CONNECTIONS } from "@/lib/config";

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-3.5 text-white/45">
      <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function OpenIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-3 text-white/30">
      <path d="M6 4H4.5A1.5 1.5 0 003 5.5v6A1.5 1.5 0 004.5 13h6a1.5 1.5 0 001.5-1.5V10M9.5 3H13v3.5M7 9l6-6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-3.5 text-white/55">
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M2.5 8h11M8 2.5c1.6 1.7 2.5 3.5 2.5 5.5s-.9 3.8-2.5 5.5M8 2.5C6.4 4.2 5.5 6 5.5 8s.9 3.8 2.5 5.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function ConnectionGrid() {
  return (
    <section className="flex flex-col gap-2">
      <span className="font-mono text-xs text-white/45">— connections</span>
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {CONNECTIONS.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            className="group flex items-center justify-between gap-3 rounded-md border border-white/[0.06] bg-white/[0.015] px-3 py-2.5 transition-colors hover:border-white/[0.12] hover:bg-white/[0.03]"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <GlobeIcon />
              <span className="truncate font-mono text-xs text-white/60 group-hover:text-white/85">
                {c.handle}
              </span>
              {c.verified && <CheckIcon />}
            </span>
            <OpenIcon />
          </a>
        ))}
      </div>
    </section>
  );
}
