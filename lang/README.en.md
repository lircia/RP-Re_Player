<p align="center">
  <img src="../public/site-icon.png" width="120" alt="Re Player logo" />
</p>

<div align="center">

# 🎬 Re Player (RP)

**A link-based media library built with Astro, running on Cloudflare Workers**

[Latina](../README.md) · [日本語](README.ja.md) · [简体中文](README.zh.md) · English

<details>
<summary>More languages</summary>

[Português](README_pt.md) · [Español](README_es.md) · [Ελληνικά](README_el.md) · [Русский](README_ru.md) · [한국어](README_ko.md) · [हिन्दी](README_hi.md) · [Tiếng Việt](README_vi.md) · [Українська](README_uk.md) · [Bahasa Indonesia](README_id.md) · [Bahasa Melayu](README_ms.md) · [Italiano](README_it.md) · [Deutsch](README_de.md) · [Nederlands](README_nl.md) · [Svenska](README_sv.md) · [Dansk](README_da.md) · [Čeština](README_cs.md) · [Français](README_fr.md) · [Polski](README_pl.md) · [فارسی](README_fa.md) · [עברית](README_he.md) · [مصرى](README_arz.md) · [Magyar](README_hu.md) · [Suomi](README_fi.md) · [Norsk](README_no.md) · [اردو](README_ur.md) · [বাংলা](README_bn.md) · [தமிழ்](README_ta.md) · [Oʻzbekcha](README_uz.md) · [Кыргызча](README_ky.md) · [Монгол](README_mn.md) · [ไทย](README_th.md) · [Türkçe](README_tr.md) · [Қазақша](README_kk.md) · [العربية](README_ar.md) · [संस्कृतम्](README_sa.md) · [Ἑλληνικὴ ἀρχαία](README_grc.md) · [Ænglisc](README_ang.md) · [Norrœnt mál](README_non.md) · [Esperanto](README_eo.md) · [繁體中文](README_zh-TW.md) · [文言文](README_lzh.md)
</details>

[![license](https://img.shields.io/badge/license-MIT-green)](../LICENSE)
[![Astro](https://img.shields.io/badge/Astro-7-orange)](https://astro.build)
[![Node](https://img.shields.io/badge/node-%3E%3D22-brightgreen)](https://nodejs.org)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-f38020?logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/)

</div>

---

## 📝 About

Re Player is a **link-based media library**. An administrator mounts external videos, audio, and images under a virtual `/root` directory, and visitors browse the tree on the left while playing media in the browser player on the right. No storage provider is mounted directly. The project runs on **Astro + Cloudflare Workers**, with no dedicated server required.

**Repository**: [github.com/lircia/RP-Re_Player](https://github.com/lircia/RP-Re_Player)

> [!NOTE]
> Re Player's original source code is licensed under **MIT**. Third-party components retain their own licenses and notices.
>
> The project includes `movi-player` 0.4.1, which is distributed under the Apache License 2.0 together with its listed third-party components. See [THIRD-PARTY-NOTICES.md](../THIRD-PARTY-NOTICES.md) and the included [movi-player license text](../THIRD-PARTY-NOTICES) for the applicable notices.
>
## 🚀 Quick Start

### Requirements

- **Node.js ≥ 22** (required by Astro 7)
- **npm** or **pnpm**

### Run Locally

> [!NOTE]
> Local running through `Local.cmd` in the main repository is incomplete and can only be accessed from the same computer. For access from other devices on your LAN, use this repository's `Local` branch, which is intended for LAN use.

```bash
npm install
npm run local
```

By default the service listens at `http://127.0.0.1:12067` over HTTP. Override the port with `RP_HTTP_PORT` if needed. On Debian/Linux, Wrangler's interactive dev UI is disabled.

The default administrator password is `masteradmin`. Open `/admin` manually to sign in; set the environment variable `P` to change the password.

### Deploy to Cloudflare Workers

```bash
npm run cf:deploy
```

No change to Cloudflare's build command is required.

## ✨ Features

- **🎞️ Multi-format playback** — video, audio, and image in one player
- **🗂️ Link pseudo-mounts** — mount any external media URL under the fixed `/root` path
- **📝 ASS subtitles** — rendered in-browser with JASSUB/libass plus bundled SC/JP font fallbacks
- **🎤 LRC lyrics** — real-time synced highlighting with up to five tracks: primary, romanization, translation, and two extra languages
- **🌍 Language options** — 45 selectable languages, with browser and country detection where applicable and manual selection always available
- **📊 Visitor analytics** — `/table` shows visit, directory, media, and play events
- **🌗 Five themes** — Default, Retro, Azure, New Blue, Light Gray, switched from one admin button
- **🔒 Password protected** — both `/admin` and `/table` require the administrator password
- **💾 D1 persistence** — falls back to in-memory storage when D1 is unavailable
- **📈 Umami analytics** — optional [Umami](https://umami.is) integration
- **🔌 Remote API** — `/api/v1` mount management with API keys; see the API documentation

## 🌐 Public Routes

| Route | Purpose |
| --- | --- |
| `/` | Main visitor player and media page under `/root` |
| `/<folder>/...` | Open the corresponding media or folder directly |
| `/Tree/...` | Native player page for media mounted at `/root/tree` |
| `/table` | Visitor analytics page (requires the admin password) |
| `/admin` | Admin console (pseudo-mounts, themes, settings) |
| `/302` | Redirect mount manager; available when `R302=1` |
| `/api/v1` | Remote mount API; see [API_en.md](API_en.md) |

Pseudo-mounts support video, audio, and images. Adding a direct file mount is no longer supported. `Tree` is a special directory under `/root/tree` and is omitted from the main directory listing.

## 🔌 API

`/api/v1` provides remote list, view, delete, and add operations for pseudo mounts. It is enabled by default and authenticated with the `API` key list. See [API_en.md](API_en.md) for endpoints, request fields, examples, and error codes.

## ☁️ Cloudflare D1

The project already has an active D1 binding in `wrangler.toml`. When deploying to another Cloudflare account, create a D1 database and replace `database_name` and `database_id`:

```toml
[[d1_databases]]
binding = "D1"
database_name = "your-database-name"
database_id = "your-cloudflare-d1-database-id"
```

RP creates and upgrades the following tables automatically:

| Table | Purpose |
| --- | --- |
| `rp_pseudo_links` | Pseudo-mount information |
| `rp_redirect_mounts` | Optional 302 redirect rules |
| `rp_media_visitors` | Per-visitor media progress and completion stats |
| `rp_visitor_events` | Visit, directory, media, and play events |
| `rp_settings` | Persisted environment variables |
| `rp_visitor_theme` | Public-page visitor theme |

The D1 binding name must remain `D1`. Also configure a KV namespace binding named `KV` in the Cloudflare environment; do not commit an empty KV namespace ID to this repository.

## 🔧 Environment Variables

| Variable | Purpose |
| --- | --- |
| `A` | External media URL shown before the visitor page |
| `B` | Maximum display/playback time for `A` and `C`, in seconds; default `4.2`. Empty, zero, negative, or invalid values skip the entry animation |
| `C` | Optional external audio URL played together with `A`; mutes the `A` video when set |
| `N` | Visitor and admin brand text plus browser title; defaults to `Re-Player`. Visitor brand text stays rainbow-colored |
| `PI` | Optional HTTP(S) favicon image URL; empty by default and falls back to `/site-icon.png` if it cannot load |
| `VA` | Visitor top-left branding: `0` hides icon and text, `1` shows the icon, `1.5` shows the text, and `2` shows both; default `2`, invalid values use `2` |
| `P` | Administrator password |
| `V1` | Enables `/api/v1`: `true` (default), empty, or missing enables it; `false` disables it |
| `API` | Comma-separated API keys, e.g. `aress,oprt`; empty or missing means no key is configured and API requests return `502` |
| `R302` | Redirect mount feature and `/302` manager: `1` enables it; `0` or empty disables it (default `0`) |
| `T` | Enables/disables the China cloud-provider redirect behavior; enabled unless set to `0`, `false`, `off`, `no`, or `disabled` |
| `RP_HTTP_PORT` | Local HTTP listener port; defaults to `12067` |
| `VP` | Visitor page background image: an HTTP(S) URL, or an absolute local file path with `Local.cmd` |
| `AP` | Admin page background image: an HTTP(S) URL, or an absolute local file path with `Local.cmd` |
| `VPS` | Visitor background image opacity in percent; default `100` |
| `APS` | Admin background image opacity in percent; default `100` |
| `WM` | Movi subtitle size multiplier; default `0.6` (accepted range `0.1`–`3`) |
| `PBN` | Video control bar glass background opacity; default `0.06` (`0` transparent, `1` opaque) |
| `DB` | Storage selection for pseudo-mounts and visitor theme: `d1` or `kv`; defaults to `d1` |
| `D1` | Optional D1 binding; required for analytics and the D1 backup of KV data |
| `KV` | Optional KV namespace binding; used for pseudo-mounts and visitor theme only when `DB=kv` and the binding exists |
| `US` | Umami script URL |
| `UI` | Umami website ID |
| `UH` | Optional Umami host URL |
| `UD` | Optional Umami domain list |

When D1 is available, RP seeds `rp_settings` from non-empty `A`, `C`, `P`, `US`, `UI`, `UH`, and `UD` bindings when their `env:VARIABLE` keys are missing; stored values take priority on later deployments. `B`, `N`, `PI`, `T`, `RP_HTTP_PORT`, `WM`, `PBN`, `VP`, `AP`, `VPS`, and `APS` are read directly at runtime and are not persisted in D1. Background image opacity is applied only after the image loads; a failed image falls back to the page's solid background. Cloudflare deployments must use an HTTP(S) image URL. Absolute local paths are supported only by the incomplete `Local.cmd` runner, which reads variables from `.env` and serves configured files through a helper bound to `127.0.0.1`; on Windows, forward-slash paths such as `S:/Images/background.jpg` avoid escaping issues. `keep_vars = true` also prevents Wrangler from deleting variables configured in the Cloudflare dashboard.

Pseudo-mount links and the visitor theme use KV only when `DB` is set to `kv` and the `KV` binding exists; otherwise they fall back to D1 when bound, or in-memory storage when neither binding is available. Playback progress, analytics, visitor events, settings, and migration state remain in D1 when it is bound. In KV mode, admin mount changes and theme switches are the only operations that write KV. D1 backups are read from KV after those changes and updated only when the stored content differs; normal reads never write KV or restore D1 data into KV. The `/setup` page shows a live clock, request IP, hostname, visitor theme, pseudo-mount storage, runtime status, and Cloudflare `colo` when available, without exposing credentials or binding IDs. The status displays `Unknow` in red when D1 is not bound.

## 📖 Details

### ASS Subtitles

When adding a video, enter a public HTTP(S) URL to an `.ass` subtitle file. RP fetches the configured subtitle through its own public subtitle endpoint, avoiding ordinary browser CORS restrictions. The player requests small Noto Sans subsets for the characters used by each subtitle; bundled SC/JP fonts remain as a fallback when the font service is unavailable. Default-player ASS sizes are normalized to 62 for Chinese, 52 for Japanese, and 56 for English and other languages; English uses EB Garamond. Movi defaults to a `0.6` size multiplier and uses a slightly smaller Japanese base size of 48; its default subtitle color is white. The subtitle source must still be reachable from Cloudflare Workers.

MKV files without an external subtitle use the first embedded ASS track by default. Enabling **H5 difficult playback** in the admin console switches only that video to [movi-player](https://github.com/MrUjjwalG/movi-player), which reads the Matroska tracks in the browser and provides a subtitle selector for all embedded tracks. Videos with the option disabled continue using the existing native HTML5/JASSUB path. External ASS subtitles in the Movi path are converted to browser-compatible WebVTT; full ASS styling remains available on the native path. Movi uses HTTP Range requests for progressive loading, so the media proxy preserves upstream `206 Partial Content` responses and disables caching for the media endpoint. See Cloudflare's [Range request behavior](https://developers.cloudflare.com/cache/reference/range-requests/) and [Workers Cache limitations](https://developers.cloudflare.com/workers/cache/limitations/): Workers Cache does not store a Worker response that is already `206`, so do not force this endpoint to return a synthetic `200`.

Set `WM` to change the Movi subtitle size multiplier (default `0.6`, accepted range `0.1`–`3`). Set `PBN` to change the video control bar's glass background opacity (default `0.06`; `0` is transparent and `1` is opaque).

### LRC Lyrics

Audio mounts provide five LRC URL slots in priority order: primary lyrics (1), built-in romanization (2), built-in translation (3), and two additional languages (4 and 5). Enable **Bilingual lyrics** for the translation slot and **Multilingual lyrics**, shown to its right, for romanization and the two additional slots. RP fetches every configured URL through its lyric endpoint to avoid CORS restrictions. Romanization is shown above the primary lyric, translation below it, and the two additional tracks below the translation with smaller text. Missing tracks and timestamps without a match are omitted; one LRC containing two lines at the same timestamp is still adapted automatically.

### Automatic Language

RP selects a language from the visitor's country using the free `api.country.is` service; Cloudflare request country and the browser language are fallbacks. All 45 languages can be selected manually. Historical languages, Latin, and Literary Chinese (`lzh`) are excluded from automatic detection. Literary Chinese remains a separate language option and is not placed in a Chinese-specific group. The selected language is saved in local storage and the `rp_l` cookie. Per-media `rp_p_*` cookies store playback positions.

## 📁 Directory Structure

```
RP-Re_Player
├── src/                        # Source code
│   ├── layouts/                # Page layouts
│   ├── lib/                    # Business logic (pseudo-mounts, subtitles, lyrics, themes…)
│   ├── pages/                  # Route pages
│   │   ├── 404.astro
│   │   ├── [...path].astro      # Public direct directory route
│   │   ├── admin.astro
│   │   ├── index.astro
│   │   ├── setup.astro
│   │   ├── table.astro
│   │   ├── api/                # API endpoints
│   │   │   ├── admin/          # Admin APIs
│   │   │   └── public/         # Visitor/public APIs
│   │   └── tree/               # Native player route
│   ├── styles/                 # Global and theme styles
│   │   └── themes/             # Default and light-gray visitor themes
│   └── types/                  # Type definitions
├── public/                     # Static assets (fonts, icon, poster)
├── scripts/                    # Build and local-run scripts
├── third-party-licenses/       # Third-party license texts
├── .env.example                # Example runtime variables
├── .gitignore
├── LICENSE                     # Main project license (MIT)
├── Local.cmd                   # Local-only launcher
├── THIRD-PARTY-NOTICES         # Third-party attribution and notices
├── README.md                   # Latin documentation
├── lang/README.en.md                # English documentation
├── lang/README.zh.md                # Chinese documentation
├── lang/README.ja.md                # Japanese documentation
├── API.md                      # Latin API documentation
├── lang/API_en.md                   # English API documentation
├── lang/API_zh.md                   # Chinese API documentation
├── lang/API_jp.md                   # Japanese API documentation
├── lang/                       # README and API quick references in other languages
├── astro.config.mjs            # Astro configuration
├── wrangler.toml               # Cloudflare configuration
└── package.json                # Project dependencies
```

## 🙏 Acknowledgements

- [Astro](https://astro.build) — Web framework
- [JASSUB](https://github.com/ThaUnknown/jassub) / [libass](https://github.com/libass/libass) — ASS subtitle rendering
- [movi-player](https://github.com/MrUjjwalG/movi-player) — media player
- [PlaysVideo](https://github.com/kzahel/playsvideo) — optional H5-difficult playback
- [Umami](https://umami.is) — optional website analytics

## ⚖️ License

The original Re Player source code is licensed under the [MIT License](../LICENSE). Third-party dependencies retain their own licenses. `movi-player` 0.4.1 is licensed under Apache License 2.0 and `playsvideo` 0.4.7 under MIT. See [THIRD-PARTY-NOTICES.md](../THIRD-PARTY-NOTICES.md) before redistributing a build.
