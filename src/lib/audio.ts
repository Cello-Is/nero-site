let el: HTMLAudioElement | null = null;

export function getAmbient(): HTMLAudioElement {
  if (typeof window === "undefined") {
    throw new Error("getAmbient called on server");
  }
  if (!el) {
    el = new Audio("/audio/ambient.mp3");
    el.loop = true;
    el.volume = 0.35;
    el.preload = "auto";
  }
  return el;
}
