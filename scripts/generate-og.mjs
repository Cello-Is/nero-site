import satori from "satori";
import { Resvg, initWasm } from "@resvg/resvg-wasm";
import { readFile, writeFile } from "fs/promises";
import { join } from "path";

const ROOT = process.cwd();
const FONTS = join(ROOT, "src/app/_fonts");

const h = (tag, props, ...children) => ({
  type: tag,
  props: {
    ...(props || {}),
    children: children.length === 0 ? undefined : children.length === 1 ? children[0] : children,
  },
});

async function loadResvgWasm() {
  const wasmPath = join(ROOT, "node_modules/@resvg/resvg-wasm/index_bg.wasm");
  const wasm = await readFile(wasmPath);
  await initWasm(wasm);
}

function hueFromId(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return Math.abs(h) % 360;
}

async function svgToPng(svg, width) {
  const resvg = new Resvg(svg, { fitTo: { mode: "width", value: width } });
  return resvg.render().asPng();
}

async function buildOg() {
  const geist = await readFile(join(FONTS, "Inter.woff"));
  const geistBold = await readFile(join(FONTS, "Inter-Bold.woff"));
  const mono = await readFile(join(FONTS, "JetBrainsMono.woff"));
  const hue = hueFromId("1472428955960217620");
  const AVATAR_URL = "https://cdn.discordapp.com/avatars/1472428955960217620/f74dcb787e276f1b879f2ba359d0e2a0.png?size=256";
  const avRes = await fetch(AVATAR_URL);
  const avBuf = Buffer.from(await avRes.arrayBuffer());
  const avB64 = "data:image/png;base64," + avBuf.toString("base64");

  const W = 1200, H = 630;

  const tree = h("div", {
    style: {
      width: W, height: H, display: "flex", flexDirection: "column",
      background: "#0e0e0e", fontFamily: "Geist", color: "white", position: "relative",
    },
  },
    h("div", {
      style: {
        width: "100%", height: 240, display: "flex",
        background: `linear-gradient(135deg, hsl(${hue}, 30%, 22%) 0%, hsl(${(hue + 30) % 360}, 26%, 12%) 55%, hsl(${(hue + 60) % 360}, 20%, 8%) 100%)`,
      },
    }),
    h("div", {
      style: { display: "flex", position: "absolute", top: 32, left: 48, alignItems: "center", gap: 10 },
    },
      h("span", { style: { fontStyle: "italic", fontSize: 30, color: "rgba(255,255,255,0.75)" } }, "n"),
      h("span", { style: { fontFamily: "Mono", fontSize: 15, letterSpacing: "0.3em", color: "rgba(255,255,255,0.4)" } }, "NERO"),
    ),
    h("img", {
      src: avB64, width: 150, height: 150,
      style: { position: "absolute", top: 170, left: 64, borderRadius: 75, border: "6px solid #0e0e0e" },
    }),
    h("div", { style: { display: "flex", flexDirection: "column", paddingTop: 110, paddingLeft: 64, paddingRight: 64, gap: 12 } },
      h("div", { style: { display: "flex", alignItems: "center", gap: 14 } },
        h("span", { style: { fontSize: 56, fontWeight: 700, letterSpacing: "-0.02em" } }, "Nero"),
        h("span", { style: { fontSize: 30, color: "#60a5fa" } }, "✦"),
      ),
      h("span", { style: { fontFamily: "Mono", fontSize: 22, color: "rgba(255,255,255,0.55)" } }, "@nerologs · dnd"),
      h("span", { style: { fontSize: 24, color: "rgba(255,255,255,0.65)", marginTop: 10, maxWidth: 950, lineHeight: 1.4 } }, "1 web done, ongoing 1 more and 1 new discord app."),
      h("div", { style: { display: "flex", gap: 12, marginTop: 24 } },
        h("div", { style: { display: "flex", alignItems: "center", gap: 8, border: "1px solid rgba(52,211,153,0.3)", background: "rgba(52,211,153,0.08)", color: "rgba(110,231,183,0.95)", fontFamily: "Mono", fontSize: 16, padding: "9px 16px", borderRadius: 999 } },
          h("div", { style: { width: 8, height: 8, borderRadius: 4, background: "rgb(52,211,153)" } }),
          "open to collabs",
        ),
        h("div", { style: { border: "1px solid rgba(255,255,255,0.10)", background: "rgba(255,255,255,0.03)", color: "rgba(255,255,255,0.65)", fontFamily: "Mono", fontSize: 16, padding: "9px 16px", borderRadius: 999 } }, "gmt+8"),
        h("div", { style: { border: "1px solid rgba(255,255,255,0.10)", background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.75)", fontFamily: "Mono", fontSize: 16, padding: "9px 16px", borderRadius: 999 } }, "nero"),
      ),
    ),
    h("div", { style: { display: "flex", position: "absolute", bottom: 36, right: 56, fontFamily: "Mono", fontSize: 18, color: "rgba(255,255,255,0.32)", letterSpacing: "0.15em" } }, "nerolog.dev"),
  );

  const svg = await satori(tree, {
    width: W, height: H,
    fonts: [
      { name: "Geist", data: geist, style: "normal", weight: 400 },
      { name: "Geist", data: geistBold, style: "normal", weight: 700 },
      { name: "Mono", data: mono, style: "normal", weight: 400 },
    ],
  });

  const png = await svgToPng(svg, W);
  await writeFile(join(ROOT, "public/og.png"), png);
  console.log("[+] wrote public/og.png", png.length, "bytes");
}

async function buildIcon() {
  const geist = await readFile(join(FONTS, "Inter.woff"));
  const tree = h("div", {
    style: { width: 512, height: 512, display: "flex", alignItems: "center", justifyContent: "center", background: "#0e0e0e", fontFamily: "Geist", color: "white", fontStyle: "italic", fontSize: 380 },
  }, "n");

  const svg = await satori(tree, {
    width: 512, height: 512,
    fonts: [{ name: "Geist", data: geist, style: "normal", weight: 400 }],
  });
  const png = await svgToPng(svg, 512);
  await writeFile(join(ROOT, "public/icon.png"), png);
  console.log("[+] wrote public/icon.png", png.length, "bytes");
}

async function main() {
  await loadResvgWasm();
  await buildOg();
  await buildIcon();
  console.log("[ok] done");
}

main().catch((e) => { console.error("[fail]", e); process.exit(1); });
