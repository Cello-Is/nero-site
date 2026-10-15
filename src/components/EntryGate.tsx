"use client";

import { useEffect, useRef, useState } from "react";
import { getAmbient } from "@/lib/audio";

export function EntryGate() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [visible]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let raf = 0;
    let px = 0.5, py = 0.5, tx = 0.5, ty = 0.5;
    const tick = () => {
      px += (tx - px) * 0.09;
      py += (ty - py) * 0.09;
      root.style.setProperty("--mx", px.toFixed(4));
      root.style.setProperty("--my", py.toFixed(4));
      if (Math.abs(tx - px) > 0.0008 || Math.abs(ty - py) > 0.0008) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth;
      ty = e.clientY / window.innerHeight;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const dismiss = (withAudio: boolean) => {
    if (withAudio) {
      try {
        const el = getAmbient();
        const p = el.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {}
    }
    setExiting(true);
    window.dispatchEvent(new CustomEvent("nero:entered", { detail: { audio: withAudio } }));
    window.setTimeout(() => setVisible(false), 900);
  };

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className={
        "fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-bg " +
        (exiting ? "gate-exit" : "")
      }
      style={{ ["--mx" as any]: "0.5", ["--my" as any]: "0.5" }}
    >
      {/* bloom 1 — violet, parallax follow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 size-[80vmin]"
        style={{
          transform: "translate3d(calc(-50% + (var(--mx) - 0.5) * 40px), calc(-50% + (var(--my) - 0.5) * 40px), 0)",
        }}
      >
        <div
          className="gate-bloom-1 size-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(120,90,200,0.20) 0%, rgba(120,90,200,0.05) 45%, transparent 72%)",
          }}
        />
      </div>

      {/* bloom 2 — cool blue, opposite parallax */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[30%] top-[60%] size-[55vmin]"
        style={{
          transform: "translate3d(calc(-50% + (var(--mx) - 0.5) * -55px), calc(-50% + (var(--my) - 0.5) * -55px), 0)",
        }}
      >
        <div
          className="gate-bloom-2 size-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(80,130,220,0.16) 0%, transparent 65%)",
          }}
        />
      </div>

      {/* cursor glow — desktop only */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden sm:block"
        style={{
          background:
            "radial-gradient(600px circle at calc(var(--mx) * 100%) calc(var(--my) * 100%), rgba(255,255,255,0.05), transparent 40%)",
        }}
      />

      {/* grain */}
      <div
        aria-hidden
        className="gate-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          backgroundSize: "160px 160px",
        }}
      />

      {/* corner brackets */}
      <span aria-hidden className="gate-fade gate-fade-1 pointer-events-none absolute left-4 top-4 size-5 border-l border-t border-white/15" />
      <span aria-hidden className="gate-fade gate-fade-1 pointer-events-none absolute right-4 top-4 size-5 border-r border-t border-white/15" />
      <span aria-hidden className="gate-fade gate-fade-1 pointer-events-none absolute left-4 bottom-4 size-5 border-l border-b border-white/15" />
      <span aria-hidden className="gate-fade gate-fade-1 pointer-events-none absolute right-4 bottom-4 size-5 border-r border-b border-white/15" />

      {/* corner marks */}
      <div className="gate-fade gate-fade-1 absolute left-8 top-7 flex items-center gap-1.5">
        <span className="font-serif text-base italic leading-none text-white/70">n</span>
        <span className="font-mono text-[0.55rem] tracking-[0.28em] text-white/35">NERO</span>
      </div>
      <div className="gate-fade gate-fade-1 absolute right-8 top-7 font-mono text-[0.55rem] tracking-[0.28em] text-white/25">
        EST · 2026
      </div>

      {/* center */}
      <div className="relative flex flex-col items-center px-6">
        <span className="gate-fade gate-fade-2 mb-8 font-mono text-[0.6rem] tracking-[0.4em] text-white/35">
          TAPPED IN
        </span>

        <div
          style={{
            transform: "translate3d(calc((var(--mx) - 0.5) * 14px), calc((var(--my) - 0.5) * 14px), 0)",
          }}
        >
          <div className="gate-breath">
            <h1
              className="gate-wordmark font-serif text-[4.5rem] italic leading-[0.95] text-white/95 sm:text-[7rem]"
              style={{
                textShadow:
                  "0 0 60px rgba(160,130,255,0.20), 0 0 120px rgba(120,90,200,0.12)",
              }}
            >
              nero
            </h1>
          </div>
        </div>

        <span className="gate-fade gate-fade-3 mt-10 max-w-[26ch] text-center font-mono text-[0.65rem] leading-relaxed tracking-wide text-white/40">
          developer · gamer · doesn&apos;t sleep
        </span>

        <div className="gate-fade gate-fade-4 mt-14 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => dismiss(true)}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/[0.14] bg-white/[0.02] px-5 py-2.5 font-mono text-xs text-white/80 transition-all duration-300 hover:border-white/[0.30] hover:bg-white/[0.05] hover:text-white"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.10] to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            <span className="relative flex size-1.5 items-center justify-center">
              <span className="absolute inline-flex size-1.5 rounded-full bg-emerald-400/60 animate-ping" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="relative tracking-wide">enter with sound</span>
          </button>

          <button
            type="button"
            onClick={() => dismiss(false)}
            className="group font-mono text-[0.65rem] tracking-wider text-white/30 transition-colors duration-300 hover:text-white/70"
          >
            <span className="relative">
              enter silently
              <span className="absolute -bottom-0.5 left-0 h-[1px] w-0 bg-white/40 transition-[width] duration-300 group-hover:w-full" />
            </span>
          </button>
        </div>
      </div>

      {/* bottom hint */}
      <div className="gate-fade gate-fade-4 absolute bottom-7 font-mono text-[0.55rem] tracking-[0.3em] text-white/20">
        AMBIENT · SPOTIFY PREVIEW
      </div>

      {/* hairlines */}
      <div aria-hidden className="pointer-events-none absolute left-[15%] right-[15%] top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}
