"use client";

import { useEffect, useState } from "react";
import { getAmbient } from "@/lib/audio";

export function EntryGate() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [visible]);

  const dismiss = (withAudio: boolean) => {
    if (withAudio) {
      try {
        const el = getAmbient();
        const p = el.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {}
    }
    setFading(true);
    window.dispatchEvent(
      new CustomEvent("nero:entered", { detail: { audio: withAudio } })
    );
    window.setTimeout(() => setVisible(false), 500);
  };

  if (!visible) return null;

  return (
    <div
      className={
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg transition-opacity duration-500 " +
        (fading ? "opacity-0" : "opacity-100")
      }
    >
      <span className="gate-in gate-in-1 mb-6 font-mono text-[0.65rem] tracking-[0.3em] text-white/40">
        nero
      </span>
      <h1 className="gate-in gate-in-2 font-serif text-5xl italic text-white/90 sm:text-7xl">
        nero
      </h1>
      <button
        type="button"
        onClick={() => dismiss(true)}
        className="gate-in gate-in-3 mt-12 font-mono text-xs text-white/70 transition-colors hover:text-white"
      >
        click to enter
      </button>
      <button
        type="button"
        onClick={() => dismiss(false)}
        className="gate-in gate-in-4 mt-3 font-mono text-[0.65rem] text-white/30 transition-colors hover:text-white/60"
      >
        click to enter without audio
      </button>
    </div>
  );
}
