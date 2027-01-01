# 🎬 Re Player (RP)

**Mēdia-bōc þurh hringas, mid Astro and Cloudflare Workers geworht.**

## Ymbe þisne ġewyrht

Þone tīðere sett mountas tō ārīmedum wīdeo-, stefne- and bilde-URLum under þām āfæstum `/root` stīġe. Cēapere lōcaþ þone trēow and spēlaþ þāra fīla on þām brōwseran. Nān stōwung-provider is þurh þisne ġewyrht ārǣded; Astro and Cloudflare Workers þurfon nānne ānlīpian server.

## Hræd ingang

Nōdþearf is Node.js 22 oððe nīwra, and npm oððe pnpm.

```sh
npm install
npm run local
```

Se local līċer hȳrþ on `http://127.0.0.1:12067`; `RP_HTTP_PORT` mæg þone port āwendan. Se ġiefene tīðere-word is `masteradmin`; set `P` tō āwendanne. Open `/admin` tō inn-gānne. Tō Cloudflare Workers dimitte mid `npm run cf:deploy`.

## Þæt hē dēþ

- Wīdeo, stefne and bilde speleþ on ānum player; þā ārīmedan stīġas under `/root`.
- ASS ondersprǣċ is ġeendebyrd þurh JASSUB/libass; LRC songlines wendaþ mid tīde.
- Fīf themes sind: Default, Retro, Azure, New Blue and Light Gray.
- 45 sprǣċa sind gecorenne; country and brōwser mæg āceosan, ac man mæġ ālǣran.
- `/table` tō gēst-anlōcan; `/admin` tō mountum, themes and settingum.
- D1 is stæþð; Umami analytics and `/api/v1` sind āsetedlic.

## Openlīċe stīġas

| Stīg | Āndett |
| --- | --- |
| `/` | Hēafod-plegere |
| `/<folder>/...` | Gelīcu fīl and spearc |
| `/Tree/...` | Native player for mount `/root/tree` |
| `/admin` | Tīdere panel |
| `/table` | Gēst-anlōca; tīdere-word is nēodþearf |
| `/302` | Redirect mounts; þurh `R302=1` āwended |
| `/api/v1` | Remote mount API; [API rǣd](API_ang.md) |

`/api/v1` is āwended by default; `V1=false` ādrīfþ hit. `API` takes comma-sǣped keys, swā `aress,oprt`; ungesett `API` hȳrþ wið HTTP 502. Se API can list, view, add and delete mount records. Remote files are not deleted.

## Stōwung and settingas

Cloudflare needs D1 binding `D1` and KV namespace `KV`; `DB=d1` is default, `DB=kv` āceoseþ KV for mounts and visitor theme. If neither is available, mounts fall back to in-memory stōwung. D1 creates its tables itself for mounts, redirects, playback stats, visitor events, settings and theme.

`A`, `B`, `C` control the intro media and playback duration; `N`, `PI`, `VA` control name, favicon and visitor brand. `P` is the admin password. `VP`/`AP` set visitor/admin backgrounds, `VPS`/`APS` their opacity. `R302` āwendeþ redirect control, `T` cloud-provider redirects. `WM` changes Movi subtitle size; `PBN` control-bar opacity. `US`, `UI`, `UH`, `UD` configure Umami. `RP_HTTP_PORT` defaults to `12067`. The full [English guide](README.en.md) has exact accepted values.

## Ondersprǣċ, sang and sprǣċ

ASS may be set as a public HTTP(S) subtitle URL. MKV uses its first embedded ASS track; **H5 difficult playback** selects Movi for that video and exposes embedded tracks. LRC URLs provide synced lyrics; **Multilingual lyrics** has five LRC URL fields: primary lyrics, translation, romanization, and two additional languages. Subtitle and lyric requests are proxied to avoid normal browser CORS limits. Country and browser settings may choose the language; historical languages and Literary Chinese (`lzh`) need manual selection. Preferences use local storage and cookie `rp_l`; playback positions use `rp_p_*` cookies.

## Directory and license

Application code is in `src/` (`pages/`, `lib/`, `styles/`); static files in `public/`, scripts in `scripts/`, and third-party notices in `THIRD-PARTY-NOTICES.md`. Re Player source is MIT licensed. Dependencies keep their own licenses; see [third-party notices](../THIRD-PARTY-NOTICES.md). Other guides: [Latin](../README.md), [English](README.en.md), [Chinese](README.zh.md), [Japanese](README.ja.md), and [API](API_ang.md).
