"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { CONNECTIONS } from "@/lib/config";

const ROUTES = [
  { path: "/",          label: "home" },
  { path: "/projects",  label: "projects" },
  { path: "/skills",    label: "skills" },
  { path: "/setup",     label: "setup" },
  { path: "/music",     label: "music" },
  { path: "/contact",   label: "contact" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const run = useCallback((fn: () => void) => {
    setOpen(false);
    setTimeout(fn, 50);
  }, []);

  const toggleAudio = useCallback(() => {
    window.dispatchEvent(new CustomEvent("nero:toggle-audio"));
  }, []);

  const copyEmail = useCallback(async () => {
    const email = "marceljelz855@gmail.com";
    try { await navigator.clipboard.writeText(email); } catch {}
  }, []);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="open command palette"
        className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full border border-white/[0.08] bg-bg/85 px-3 py-1.5 font-mono text-[0.65rem] tracking-wider text-white/45 backdrop-blur-sm transition-colors hover:border-white/[0.16] hover:text-white/80 sm:bottom-4 sm:left-16"
      >
        <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="7" cy="7" r="4.5" />
          <path d="M10.5 10.5L14 14" strokeLinecap="round" />
        </svg>
        <span className="hidden sm:inline">⌘K</span>
      </button>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center bg-black/50 px-4 pt-24 backdrop-blur-sm sm:pt-32"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[520px] overflow-hidden rounded-lg border border-white/[0.10] bg-bg/95 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-md"
      >
        <Command label="Command Menu" className="text-white">
          <div className="border-b border-white/[0.06]">
            <Command.Input
              autoFocus
              placeholder="type a command…"
              className="w-full bg-transparent px-4 py-3 font-mono text-sm text-white/85 placeholder:text-white/30 focus:outline-none"
            />
          </div>
          <Command.List className="max-h-[420px] overflow-y-auto p-2">
            <Command.Empty className="px-4 py-8 text-center font-mono text-xs text-white/35">
              nothing matched.
            </Command.Empty>

            <Command.Group heading="navigate" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.6rem] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-white/30">
              {ROUTES.map((r) => (
                <Command.Item
                  key={r.path}
                  value={r.label}
                  onSelect={() => run(() => router.push(r.path))}
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 font-mono text-xs text-white/70 data-[selected=true]:bg-white/[0.05] data-[selected=true]:text-white"
                >
                  <span className="text-white/30">→</span>
                  {r.label}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="links" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.6rem] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-white/30">
              {CONNECTIONS.filter((c) => c.label !== "Email").map((c) => (
                <Command.Item
                  key={c.label}
                  value={c.label + " " + c.handle}
                  onSelect={() => run(() => window.open(c.href, "_blank"))}
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 font-mono text-xs text-white/70 data-[selected=true]:bg-white/[0.05] data-[selected=true]:text-white"
                >
                  <span className="text-white/30">↗</span>
                  {c.label}
                  <span className="text-white/30">·</span>
                  <span className="text-white/40">{c.handle}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="actions" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.6rem] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-white/30">
              <Command.Item
                value="toggle audio mute ambient"
                onSelect={() => run(() => toggleAudio())}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 font-mono text-xs text-white/70 data-[selected=true]:bg-white/[0.05] data-[selected=true]:text-white"
              >
                <span className="text-white/30">♪</span>
                toggle ambient audio
              </Command.Item>
              <Command.Item
                value="copy email marceljelz855"
                onSelect={() => run(() => { copyEmail(); })}
                className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 font-mono text-xs text-white/70 data-[selected=true]:bg-white/[0.05] data-[selected=true]:text-white"
              >
                <span className="text-white/30">✎</span>
                copy email
              </Command.Item>
            </Command.Group>
          </Command.List>
          <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-2 font-mono text-[0.6rem] tracking-wider text-white/25">
            <span>↑↓ navigate</span>
            <span>↵ select</span>
            <span>esc close</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
