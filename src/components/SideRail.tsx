"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const NAV = [
  { href: "/",         label: "home",     d: "M4 11.5L12 4l8 7.5M6 10v9a1 1 0 001 1h3v-6h4v6h3a1 1 0 001-1v-9" },
  { href: "/projects", label: "projects", d: "M4 7a2 2 0 012-2h3l2 2h7a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2V7z" },
  { href: "/skills",   label: "skills",   d: "M4 18V8m4 10V4m4 14v-8m4 8V6m4 12v-10" },
  { href: "/setup",    label: "setup",    d: "M4 5h16v10H4zM9 19h6M12 15v4" },
  { href: "/music",    label: "music",    d: "M9 18V6l10-2v12M9 18a2 2 0 11-4 0 2 2 0 014 0zm10-2a2 2 0 11-4 0 2 2 0 014 0z" },
  { href: "/contact",  label: "contact",  d: "M4 6h16v12H4zM4 6l8 6 8-6" },
];

export function SideRail() {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 top-0 z-50 flex h-[100dvh] w-12 flex-col items-center justify-center gap-1 border-r border-white/[0.06] bg-bg/80 backdrop-blur-sm sm:w-14">
      {NAV.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
            className={
              "group relative flex size-9 items-center justify-center rounded-md transition-[color,background-color] duration-300 " +
              (active ? "text-white" : "text-white/45 hover:text-white/85")
            }
          >
            {/* active bar */}
            <span
              aria-hidden
              className={
                "absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-r bg-white/70 transition-opacity duration-300 " +
                (active ? "opacity-100" : "opacity-0")
              }
            />
            {/* hover halo */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-md bg-white/[0.06] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <span className="relative">
              <Icon d={item.d} />
            </span>

            {/* tooltip — desktop hover only */}
            <span
              role="tooltip"
              className="pointer-events-none absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 translate-x-[-6px] items-center whitespace-nowrap rounded-md border border-white/[0.08] bg-bg/95 px-2.5 py-1 font-mono text-[0.65rem] tracking-tight text-white/85 opacity-0 shadow-[0_4px_20px_rgba(0,0,0,0.4)] backdrop-blur-sm transition-[opacity,transform] duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 sm:flex"
            >
              {item.label}
              <span
                aria-hidden
                className="absolute right-full top-1/2 mr-[-1px] size-0 -translate-y-1/2 border-y-[5px] border-r-[5px] border-y-transparent border-r-white/[0.08]"
              />
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
