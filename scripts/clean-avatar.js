const fs = require("fs");
const path = require("path");

const OUT = path.join(process.cwd(), "public", "avatar");
const DESCRIPTOR_URL = process.env.DESCRIPTOR_URL;

if (!DESCRIPTOR_URL) {
  console.error("[!] DESCRIPTOR_URL not set");
  process.exit(1);
}

async function fetchAnyHash(hash, cookie, userId) {
  const hosts = ["t0","t1","t2","t3","t4","t5","t6","t7"];
  for (const h of hosts) {
    const r = await fetch(`https://${h}.rbxcdn.com/${hash}`, {
      headers: {
        Cookie: `.ROBLOSECURITY=${cookie}`,
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36",
        Referer: `https://www.roblox.com/users/${userId}/profile`,
      },
    });
    if (r.status === 200) return Buffer.from(await r.arrayBuffer());
  }
  throw new Error("all shards failed for " + hash);
}

async function main() {
  const cookie = process.env.ROBLOSECURITY;
  const userId = process.env.USER_ID || "7421838929";
  if (!cookie) throw new Error("ROBLOSECURITY missing");

  console.log("[*] fetching descriptor...");
  const desc = await fetch(DESCRIPTOR_URL, { headers: { "Accept-Encoding": "gzip" } }).then(r => r.json());

  const uniqueHashes = [...new Set(desc.textures)];
  console.log("[*] unique textures:", uniqueHashes.length);

  // wipe old texture files
  for (const f of fs.readdirSync(OUT)) {
    if (f.startsWith("30DAY-") || f.startsWith("tex_")) {
      fs.unlinkSync(path.join(OUT, f));
    }
  }

  const savedMap = {};
  for (const h of uniqueHashes) {
    const buf = await fetchAnyHash(h, cookie, userId);
    const name = `${h}.png`;
    fs.writeFileSync(path.join(OUT, name), buf);
    savedMap[h] = name;
    console.log(`[+] ${name} (${buf.length} bytes)`);
  }

  // rewrite MTL: point map_* lines at local filenames with .png extension
  console.log("[*] rewriting avatar.mtl texture refs...");
  const mtlPath = path.join(OUT, "avatar.mtl");
  let mtl = fs.readFileSync(mtlPath, "utf8");
  for (const [hash, fname] of Object.entries(savedMap)) {
    const re = new RegExp(hash.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
    mtl = mtl.replace(re, fname);
  }
  fs.writeFileSync(mtlPath, mtl);

  // prepend mtllib if missing
  console.log("[*] ensuring avatar.obj has mtllib line...");
  const objPath = path.join(OUT, "avatar.obj");
  const obj = fs.readFileSync(objPath, "utf8");
  if (!/^mtllib\s+/m.test(obj)) {
    fs.writeFileSync(objPath, "mtllib avatar.mtl\n" + obj);
    console.log("[+] prepended mtllib avatar.mtl");
  } else {
    console.log("[+] mtllib already present");
  }

  console.log("\n[✓] final contents:");
  for (const f of fs.readdirSync(OUT).sort()) {
    const sz = fs.statSync(path.join(OUT, f)).size;
    console.log(`    ${f}  ${sz} bytes`);
  }
}

main().catch((e) => { console.error("[!] failed:", e.message); process.exit(1); });
