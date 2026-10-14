"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
  icon: React.ReactNode;
};

function Icon({ d, filled }: { d: string; filled?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-[18px]">
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={filled ? "currentColor" : "none"}
      />
    </svg>
  );
}

const NAV: NavItem[] = [
  { href: "/",         label: "home",     icon: <Icon d="M4 11.5L12 4l8 7.5M6 10v9a1 1 0 001 1h3v-6h4v6h3a1 1 0 001-1v-9" /> },
  { href: "/projects", label: "projects", icon: <Icon d="M4 7a2 2 0 012-2h3l2 2h7a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2V7z" /> },
  { href: "/skills",   label: "skills",   icon: <Icon d="M4 18V8m4 10V4m4 14v-8m4 8V6m4 12v-10" /> },
  { href: "/setup",    label: "setup",    icon: <Icon d="M4 5h16v10H4zM9 19h6M12 15v4" /> },
  { href: "/music",    label: "music",    icon: <Icon d="M9 18V6l10-2v12M9 18a2 2 0 11-4 0 2 2 0 014 0zm10-2a2 2 0 11-4 0 2 2 0 014 0z" /> },
  { href: "/contact",  label: "contact",  icon: <Icon d="M4 6h16v12H4zM4 6l8 6 8-6" /> },
];

export function SideRail() {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 top-0 z-50 flex h-[100dvh] w-12 flex-col items-center justify-center gap-1 border-r border-white/[0.06] bg-bg/80 backdrop-blur-sm sm:w-14">
      {NAV.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.label}
            className={
              "relative flex size-9 items-center justify-center rounded-md transition-colors " +
              (active
                ? "text-white"
                : "text-white/45 hover:text-white/80")
            }
          >
            {active && (
              <span className="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-r bg-white/70" />
            )}
            {item.icon}
          </Link>
        );
      })}
    </nav>
  );
}
