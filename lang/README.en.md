# 🎬 Re Player Local

Local is a core-only branch of Re Player. It keeps the player, media library, admin console, pseudo-mounts, and proxies while removing optional presentation pages, analytics, and unused assets.

[Latina](README.md) · [简体中文](README.zh.md)

## 📝 Scope

- `/Local` is the primary page; `/` redirects to `/Local`.
- Only the `default`, `light`, and `dark` visitor themes remain.
- Custom 404, `/Re`, `/Loading`, `/302`, `/table`, and `/tree/...` pages are not provided. Unknown routes use the framework default 404 response.
- Visitor analytics, playback statistics, tracking beacons, and Umami integration are removed.
- Pseudo-mount management remains available in `/admin`; only the standalone `/tree/...` player page was removed.
- Font binaries and test media are not stored in this repository. Subtitle fonts are fetched remotely at runtime.

## 🚀 Quick Start

### Requirements

- Node.js 24 LTS
- npm
- Cloudflare Workers and D1 for deployment; KV is optional

### Run Locally

On Windows, double-click `Local.cmd`. It checks the required dependencies first and installs production dependencies only when something is missing. Copy `.env.example` to `.env`, adjust it as needed, then run:

```bash
npm ci --omit=dev --no-audit --no-fund
npm run local
```

The command builds the project and starts the local runner. For source checks or scripts such as `npm run dev` and `npm run cf:deploy`, install the development dependencies first:

```bash
npm ci --include=dev --no-audit --no-fund
npm run dev
```

### Deploy to Cloudflare Workers

```bash
npm run cf:deploy
```

## ✨ Core Features

- **Multi-format playback**: video, audio, and images in one player.
- **Link pseudo-mounts**: map external media URLs to fixed paths under `/root`.
- **ASS subtitles**: rendered with JASSUB/libass, including embedded subtitle and Movi playback paths.
- **Remote subtitle fonts**: race GitHub Raw, two mirrors, and the local font proxy, with Google Fonts as a fallback.
- **LRC lyrics**: synchronized highlighting and scrolling, including bilingual tracks.
- **45 UI languages**: country and browser detection with manual selection.
- **Media proxies**: media, subtitles, covers, downloads, and HTTP Range requests.
- **Local folder API**: directory browsing for the local runner.
- **Admin console**: pseudo-mounts, themes, and runtime options.
- **Remote API**: `/api/v1` pseudo-mount management.

## 🌐 Routes

| Route | Purpose |
| --- | --- |
| `/` | Redirects to `/Local` |
| `/Local` | Visitor media library |
| `/Local/Pash/...` | Pseudo-mount media paths |
| `/admin` | Admin console; requires the administrator password |
| `/api/v1` | Remote pseudo-mount API; see [API_en.md](API_en.md) |
| Other unknown paths | Standard 404 response; no custom error page |

`/404`, `/Re`, `/Loading`, `/302`, `/table`, and `/tree/...` are no longer page routes.

## 🎨 Themes

The visitor theme list is fixed to:

- `default`
- `light`
- `dark`

Legacy or unknown theme values normalize to `default`.

## 🔤 Subtitle Fonts

Subtitle font binaries are not stored in `public/fonts` and are not packaged into the build. The player obtains them as follows:

1. Load `public/subtitle-fonts.json` and map ASS font names to font paths.
2. Race GitHub Raw, the `hello.rein.ccwu.cc` and `hello.reins.cyou` mirrors, and the same-origin `/api/public/font` proxy for each candidate; the first successful response wins.
3. Fall back to Google Fonts CSS and font files when the GitHub manifest has no usable file.
4. Enforce request timeouts, size limits, and URL allowlists.

GitHub font root:

```text
https://raw.githubusercontent.com/lircia/RP-Re_Player/main/public/fonts/
```

Mirrors use `https://hello.rein.ccwu.cc/<GitHub Raw URL>` and
`https://hello.reins.cyou/<GitHub Raw URL>`. If one mirror is unavailable, only that candidate is discarded.

## 🔌 Media and API

- `/api/v1` lists, views, adds, and deletes pseudo-mounts. Configure keys with the `API` environment variable. See [API_en.md](API_en.md).
- Public proxy endpoints such as `/api/public/sub`, `/api/public/cover`, and `/api/public/download` continue to serve subtitles, covers, and media.
- `/api/admin/local-folder` lets the local runner browse and mount local directories.

## ☁️ Storage

The D1 binding name must be `D1`. The core build creates:

| Table | Purpose |
| --- | --- |
| `rp_pseudo_links` | Pseudo-mount configuration |
| `rp_settings` | Persisted administrator-related settings |
| `rp_visitor_theme` | Visitor theme |

When `DB=kv` and a `KV` binding exists, pseudo-mounts and theme can use KV; otherwise they fall back to D1 or in-memory storage. Playback positions remain in browser cookies and are not written to D1.

## 🔧 Environment Variables

| Variable | Purpose |
| --- | --- |
| `N` | Site name; default `Re-Player` |
| `VA` | Top-bar brand visibility mode |
| `PI` | Custom favicon URL |
| `P` | Administrator password |
| `T` | Enables or disables cloud-provider redirect handling |
| `V1` | Enables `/api/v1` |
| `API` | Comma-separated `/api/v1` keys |
| `RP_HTTP_PORT` | Local HTTP port; default `12067` |
| `VP` / `AP` | Visitor and admin background image URLs |
| `VPS` / `APS` | Background opacity percentages; default `100` |
| `WM` | Movi subtitle size multiplier; default `0.6` |
| `PBN` | Video control-bar glass opacity; default `0.12` |
| `DB` | Pseudo-mount and theme storage mode: `d1` or `kv` |
| `D1` | D1 binding |
| `KV` | Optional KV binding |

Absolute local paths are unavailable on Cloudflare. Use HTTP(S) URLs or a same-origin path under `public`.

## 📁 Directory Structure

```text
RP-Local
├── src/
│   ├── components/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   │   ├── Local/
│   │   ├── api/
│   │   ├── admin.astro
│   │   └── index.astro
│   ├── styles/
│   └── types/
├── public/
│   ├── poster.svg
│   ├── site-icon.png
│   └── subtitle-fonts.json
├── scripts/
├── .env.example
├── Local.cmd
├── astro.config.mjs
├── wrangler.toml
└── package.json
```

## 📄 License

The original project uses the MIT License. Third-party dependencies retain their own licenses; see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
