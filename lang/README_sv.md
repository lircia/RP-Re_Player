# 🎬 Re Player (RP)

**Ett länkbaserat mediebibliotek byggt med Astro och Cloudflare Workers.**

## Om projektet

Administratören ansluter externa länkar till video, ljud och bilder under den virtuella sökvägen `/root`. Besökare bläddrar i katalogträdet och spelar upp medier i webbläsaren. Ingen lagringstjänst ansluts direkt och ingen särskild server behövs.

## Snabbstart

Kräver Node.js 22 eller senare samt npm eller pnpm.

```sh
npm install
npm run local
```

Den lokala tjänsten lyssnar som standard på `http://127.0.0.1:12067`; ändra port med `RP_HTTP_PORT`. Standardlösenordet för administratören är `masteradmin`; ändra det med `P` och logga in på `/admin`. Distribuera till Cloudflare Workers med `npm run cf:deploy`.

## Funktioner och sökvägar

- Spela upp video, ljud och bilder; skapa virtuella mounts under `/root`.
- ASS-undertexter med JASSUB/libass och synkroniserade LRC-låttexter.
- 45 valbara språk, fem teman och besöksanalys.
- `/` är huvudspelaren; `/<mapp>/...` öppnar motsvarande media eller mappar direkt.
- Låttexter stöder fem LRC-spår: huvudtext, översättning, romanisering och två ytterligare språk. Filmontering stöds inte längre.
- `/Tree/...` spelar upp innehåll från `/root/tree`; `/admin` hanterar mounts och inställningar.
- `/table` visar besöksaktivitet och kräver administratörslösenord.
- `/302` är tillgänglig med `R302=1`; `/api/v1` hanterar mounts på distans.

## API

API:t är aktiverat som standard; `V1=false` inaktiverar det. `API` innehåller kommaseparerade nycklar, till exempel `aress,oprt`. Om värdet saknas eller är tomt svarar anrop med HTTP 502. API:t kan lista, visa, lägga till och ta bort mount-poster. Borttagning tar bort posten, inte fjärrfilen. Läs [API-guiden](API_sv.md).

## Cloudflare, lagring och variabler

`wrangler.toml` innehåller D1-bindningen `D1`. För ett annat konto skapar du en D1-databas och konfigurerar även ett KV-namnområde som heter `KV`. `DB=d1` är standard; `DB=kv` använder KV för mounts och besökstema. Om ingetdera finns används minneslagring. D1-tabeller för mounts, omdirigeringar, uppspelningsförlopp, besökshändelser, inställningar och tema skapas automatiskt.

`A`/`B`/`C` styr introduktionsmedia och längd. `N`/`PI`/`VA` styr namn, favicon och profil; `P` är administratörslösenordet. `V1`/`API` styr API:t, `R302` omdirigeringar och `T` molnleverantörers omdirigeringsbeteende. `VP`/`AP` är bakgrundsbilder och `VPS`/`APS` deras opacitet. `WM` ändrar Movi-undertextstorlek; `PBN` kontrollfältets transparens. `DB`/`D1`/`KV` väljer lagring; `US`/`UI`/`UH`/`UD` konfigurerar Umami. `RP_HTTP_PORT` är `12067` som standard. Exakta tillåtna värden finns i [README på engelska](README.en.md).

## Undertexter och språk

Ange en offentlig HTTP(S)-adress till en ASS-fil. MKV använder som standard det första inbäddade ASS-spåret; **H5 difficult playback** växlar den videon till Movi och låter dig välja inbäddade spår. Ljud stöder synkroniserade LRC-filer; **Multilingual lyrics** erbjuder fem LRC-webbadresser: huvudtext, översättning, romanisering och två extra språk. Servern vidarebefordrar förfrågningar för att undvika vanliga CORS-begränsningar i webbläsaren. Land eller webbläsarspråk kan välja språk; historiska språk och `lzh` väljs manuellt.

## Struktur och licens

Programkoden finns i `src/`, statiska filer i `public/` och skript i `scripts/`. Re Players ursprungliga kod har MIT-licens; beroenden behåller sina egna licenser. Se [tredjepartsmeddelanden](../THIRD-PARTY-NOTICES.md), [latin](../README.md), [engelska](README.en.md), [kinesiska](README.zh.md) och [japanska](README.ja.md).
