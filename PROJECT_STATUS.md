# NERO — Project Status

_Last updated: 2026-10-14_

## Stack
Next.js 16.4.0 (App Router, Turbopack native arm64), React 19.3.0,
TypeScript 5, Tailwind v4, Three.js, clsx.

## Environment
Termux Android. Node 26.4.0, npm 12.2.0.
Project root: ~/nero-site
Native Turbopack requires: pkg install turbopack, then fresh shell.

## Completed
- Next.js scaffold, TS, Tailwind v4, App Router
- Fonts: Geist (sans), JetBrains Mono, Instrument Serif (display)
- Design tokens: src/app/globals.css  (bg #0e0e0e, text ladder, scanline)
- Metadata + viewport: src/app/layout.tsx
- src/lib/config.ts (single source of NERO content)
- src/components/PageLabel.tsx (— label pattern)
- Roblox 3D avatar renders: OBJ 2MB, MTL, 5 PNG textures
- src/components/RobloxAvatar.tsx (orbit, touch, lighting, fallback)
- Homepage v0

## Roblox pipeline
userId 7421838929 (NeroToNoms, display ネルー)

1. API key Open Cloud scope thumbnails:read.
   GET thumbnails.roblox.com/v1/users/avatar-3d?userId=7421838929
   Returns descriptor URL t{r0-7}.rbxcdn.com/30DAY-Avatar-<hash>-Obj
2. Descriptor URL anonymously fetchable, gzipped JSON with obj, mtl, textures[]
3. Sub-asset hashes require live .ROBLOSECURITY cookie. API key alone = 403.
4. scripts/fetch-avatar.js  — pulls assets to public/avatar/
5. scripts/clean-avatar.js  — dedupes textures, rewrites MTL refs to .png,
   prepends mtllib line to OBJ.

Re-export steps:
  read -s ROBLOSECURITY && export ROBLOSECURITY
  export USER_ID=7421838929
  export DESCRIPTOR_URL="<fresh descriptor URL>"
  node scripts/fetch-avatar.js
  node scripts/clean-avatar.js
  unset ROBLOSECURITY DESCRIPTOR_URL USER_ID

Descriptor URL expires 2026-11-13.
API key page: create.roblox.com/dashboard/credentials?activeTab=ApiKeysTab

## Blocked / open
- API key not yet captured. Clipboard keeps pasting the cookie.
- Descriptor URL expires 2026-11-13.
- Fallback PNG uses a 30DAY- URL, same expiry.
- Production /api/roblox/avatar route not built.

## Remaining phases
Phase 3b — API key capture, server route for descriptor refresh.
Phase 4  — profile block, connections grid, status chips, homepage polish.
Phase 5  — /projects, /skills, /setup, /music, /contact, /biolinks.
Phase 6  — left rail nav, transitions, a11y, perf.
Phase 7  — production build, Vercel deploy.

## Excluded by requirement
No Recent GitHub Activity, no commit timeline, no contribution heatmap,
no commit widgets. GitHub link is a plain external link only.

## Commands
  npm run dev
  npm run build
  npm run start
Boot test:
  timeout 40 npm run dev &
  sleep 20 && curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000
  kill %1 2>/dev/null

## Secrets
Never commit. Never paste into chat.
.env.local (gitignored)
RBX_KEY — Open Cloud API key, not yet captured
ROBLOSECURITY — session cookie, revoke by logging out

## Next step
Phase 4 — ConnectionGrid.tsx + status chips + homepage update.

---

## Update 2026-10-14 — Phases 4 & 5 & 6

Homepage v1: profile block, status chips, avatar, connections grid.
Left icon rail: 6 items, active state, navigates all routes.

Routes live and returning 200:
  /          homepage
  /projects  featured + past list
  /skills    grouped chips
  /setup     list sections
  /music     placeholder
  /contact   discord + email cards

Production build: passes clean. 7 static pages, 1 dynamic API.

Fix log:
- Removed top-level `export const revalidate` from api/roblox/avatar route
  (incompatible with Next 16 cacheComponents).
- Chip tone type renamed: neutral -> default across config + type union.

Phase 7 (current): Vercel deploy.
