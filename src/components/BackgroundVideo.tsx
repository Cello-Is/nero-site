"use client";

import { useEffect, useRef } from "react";

export function BackgroundVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tryPlay = () => {
      const p = el.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    tryPlay();

    const onInteract = () => tryPlay();
    document.addEventListener("touchstart", onInteract, { once: true });
    document.addEventListener("click", onInteract, { once: true });
    document.addEventListener("keydown", onInteract, { once: true });

    return () => {
      document.removeEventListener("touchstart", onInteract);
      document.removeEventListener("click", onInteract);
      document.removeEventListener("keydown", onInteract);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <video
        ref={ref}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="bg-video absolute inset-0 h-full w-full object-cover"
        style={{ filter: "blur(10px) saturate(0.9) brightness(0.85)", opacity: 0.85 }}
      >
        <source src="/bg.mp4" type="video/mp4" />
      </video>
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(14, 14, 14, 0.6)" }}
      />
    </div>
  );
}
