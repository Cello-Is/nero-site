"use client";

import { useEffect, useState } from "react";
import { getAmbient } from "@/lib/audio";

export function AmbientAudio() {
  const [visible, setVisible] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const onEntered = (e: Event) => {
      const detail = (e as CustomEvent<{ audio: boolean }>).detail;
      if (!detail?.audio) return;
      setVisible(true);
    };
    window.addEventListener("nero:entered", onEntered);
    const onToggle = () => {
      try {
        const el = getAmbient();
        el.muted = !el.muted;
        setMuted(el.muted);
        setVisible(true);
      } catch {}
    };
    window.addEventListener("nero:toggle-audio", onToggle);
    return () => {
      window.removeEventListener("nero:entered", onEntered);
      window.removeEventListener("nero:toggle-audio", onToggle);
    };
  }, []);

  const toggle = () => {
    try {
      const el = getAmbient();
      el.muted = !el.muted;
      setMuted(el.muted);
    } catch {}
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={muted ? "unmute ambient audio" : "mute ambient audio"}
      className="fixed bottom-4 right-4 z-40 flex size-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02] text-white/55 backdrop-blur-sm transition-colors hover:text-white/85"
    >
      {muted ? (
        <svg viewBox="0 0 24 24" className="size-4" fill="none">
          <path d="M11 5L6 9H3v6h3l5 4V5zM16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-4" fill="none">
          <path d="M11 5L6 9H3v6h3l5 4V5zM16 8a5 5 0 010 8M19 5a9 9 0 010 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}
