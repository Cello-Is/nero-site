// language: JavaScript, runtime: Node 18+
// Fetches Roblox avatar OBJ/MTL/textures. Uses DESCRIPTOR_URL if set, else calls thumbnails API with RBX_KEY.
// Sub-assets are fetched from CDN with the .ROBLOSECURITY cookie.

const fs = require("fs");
const path = require("path");

const COOKIE = process.env.ROBLOSECURITY;
const USER_ID = process.env.USER_ID || "7421838929";
const OUT = path.join(process.cwd(), "public", "avatar");
const OVERRIDE = process.env.DESCRIPTOR_URL;

if (!COOKIE) {
  console.error("[!] ROBLOSECURITY env var missing");
  process.exit(1);
}

const CDN_HOSTS = ["t0","t1","t2","t3","t4","t5","t6","t7"].map(
  (h) => `https://${h}.rbxcdn.com`
);

async function fetchWithCookie(url, accept) {
  return fetch(url, {
    headers: {
      Cookie: `.ROBLOSECURITY=${COOKIE}`,
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36",
      Referer: `https://www.roblox.com/users/${USER_ID}/profile`,
      Accept: accept || "*/*",
    },
  });
}

async function getDescriptorUrl() {
  if (OVERRIDE) {
    console.log("[+] DESCRIPTOR_URL override in use");
    return OVERRIDE;
  }
  const url = `https://thumbnails.roblox.com/v1/users/avatar-3d?userId=${USER_ID}`;
  const key = process.env.RBX_KEY;
  if (!key) throw new Error("RBX_KEY not set and no DESCRIPTOR_URL override");
  const r = await fetch(url, { headers: { "x-api-key": key } });
  const j = await r.json();
  if (!j.data || j.data.state !== "Completed") {
    throw new Error("descriptor not ready: " + JSON.stringify(j));
  }
  return j.data.imageUrl;
}

async function fetchAnyHash(hash) {
  const errors = [];
  for (const host of CDN_HOSTS) {
    const r = await fetchWithCookie(`${host}/${hash}`);
    if (r.status === 200) {
      return { buffer: Buffer.from(await r.arrayBuffer()), ct: r.headers.get("content-type") || "" };
    }
    errors.push(`${host}=${r.status}`);
  }
  throw new Error("all shards failed: " + errors.join(" "));
}

function extFromCT(ct) {
  if (!ct) return "bin";
  if (ct.includes("png")) return "png";
  if (ct.includes("jpeg") || ct.includes("jpg")) return "jpg";
  if (ct.includes("plain")) return "txt";
  return "bin";
}

function sniff(buf) {
  if (buf.length < 4) return null;
  if (buf[0] === 0x89 && buf[1] === 0x50) return "png";
  if (buf[0] === 0xff && buf[1] === 0xd8) return "jpg";
  return null;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  console.log("[*] resolving descriptor...");
  const descUrl = await getDescriptorUrl();
  console.log("[+] descriptor url:", descUrl);

  const descRes = await fetch(descUrl, { headers: { "Accept-Encoding": "gzip" } });
  const desc = await descRes.json();
  console.log("[+] hashes:", { obj: desc.obj, mtl: desc.mtl, textures: desc.textures.length });

  console.log("[*] fetching obj...");
  const obj = await fetchAnyHash(desc.obj);
  const objPath = path.join(OUT, "avatar.obj");
  fs.writeFileSync(objPath, obj.buffer);
  console.log("[+] saved avatar.obj", obj.buffer.length, "bytes");

  console.log("[*] fetching mtl...");
  const mtl = await fetchAnyHash(desc.mtl);
  const mtlPath = path.join(OUT, "avatar.mtl");
  fs.writeFileSync(mtlPath, mtl.buffer);
  console.log("[+] saved avatar.mtl", mtl.buffer.length, "bytes");

  const mtlText = mtl.buffer.toString("utf8");
  const mapLines = [...mtlText.matchAll(/map_\w+\s+(\S+)/g)].map((m) => m[1]);
  console.log("[*] mtl expects textures:", mapLines);

  const objText = obj.buffer.toString("utf8");
  const mtllib = (objText.match(/^mtllib\s+(.+)$/m) || [])[1];
  console.log("[*] obj wants mtllib:", mtllib);

  console.log("[*] fetching textures...");
  for (let i = 0; i < desc.textures.length; i++) {
    const h = desc.textures[i];
    const t = await fetchAnyHash(h);
    const ext = sniff(t.buffer) || extFromCT(t.ct) || "png";
    const filename = mapLines[i] || `tex_${i}.${ext}`;
    fs.writeFileSync(path.join(OUT, filename), t.buffer);
    console.log(`[+] saved ${filename} (${t.buffer.length} bytes)`);
  }

  if (mtllib && mtllib !== "avatar.mtl") {
    console.log(`[*] rewriting obj mtllib: ${mtllib} -> avatar.mtl`);
    const fixed = objText.replace(/^mtllib\s+.+$/m, "mtllib avatar.mtl");
    fs.writeFileSync(objPath, fixed);
  }

  console.log("\n[✓] done. Files in public/avatar/:");
  for (const f of fs.readdirSync(OUT)) console.log("    " + f);
}

main().catch((e) => {
  console.error("[!] failed:", e.message);
  process.exit(1);
});
