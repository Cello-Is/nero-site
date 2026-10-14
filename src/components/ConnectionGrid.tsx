import { CONNECTIONS } from "@/lib/config";
import { BRAND, SERVICE_ICON } from "@/components/Icons";

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-3.5 text-white/45">
      <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" className="size-3.5 text-white/25 transition-colors duration-200 group-hover:text-white/60">
      <path d="M4 8h8M8.5 4.5L12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ConnectionGrid() {
  return (
    <section className="flex flex-col gap-2">
      <span className="font-mono text-xs text-white/45">— connections</span>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {CONNECTIONS.map((c) => {
          const Icon = SERVICE_ICON(c.label);
          const brand = BRAND[c.label] ?? "#ffffff";
          return (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              className="group relative flex items-center gap-3 overflow-hidden rounded-lg border border-white/[0.06] bg-white/[0.015] px-3.5 py-3 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.03]"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(circle at 12% 50%, " + brand + "22, transparent 60%)" }}
              />
              <span className="relative flex size-9 shrink-0 items-center justify-center rounded-md border border-white/[0.06] bg-white/[0.02] text-white/60">
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-md opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: brand + "18" }}
                />
                <span
                  className="relative transition-colors duration-300"
                  style={{ color: "inherit" }}
                >
                  <Icon className="size-[18px]" />
                </span>
              </span>
              <span className="relative flex min-w-0 flex-1 flex-col">
                <span className="flex items-center gap-1.5">
                  <span className="text-sm text-white/80 transition-colors duration-200 group-hover:text-white">
                    {c.label}
                  </span>
                  {c.verified && <CheckIcon />}
                </span>
                <span className="truncate font-mono text-[0.65rem] text-white/40 transition-colors duration-200 group-hover:text-white/60">
                  {c.handle}
                </span>
              </span>
              <ArrowIcon />
            </a>
          );
        })}
      </div>
    </section>
  );
}
