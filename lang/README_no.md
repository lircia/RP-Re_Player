# 🎬 Re Player (RP)

**Et lenkebasert mediebibliotek bygget med Astro og Cloudflare Workers.**

## Om prosjektet

Administratorer kobler eksterne video-, lyd- og bildelenker til virtuelle stier under `/root`. Besøkende blar i mappetreet og spiller av medier i nettleseren. Ingen lagringstjeneste kobles direkte til, og en egen server er ikke nødvendig.

## Hurtigstart

Krever Node.js 22 eller nyere og npm eller pnpm.

```sh
npm install
npm run local
```

Den lokale tjenesten lytter som standard på `http://127.0.0.1:12067`; endre port med `RP_HTTP_PORT`. Standardpassordet for administrator er `masteradmin`; endre det med `P` og logg inn på `/admin`. Kjør `npm run cf:deploy` for å distribuere til Cloudflare Workers.

## Funksjoner og ruter

- Spill av video, lyd og bilder; opprett virtuelle mounts under `/root`.
- ASS-undertekster med JASSUB/libass og synkroniserte LRC-sangtekster.
- 45 språk å velge mellom, fem temaer og besøksanalyse.
- `/` er hovedspilleren; `/<mappe>/...` åpner de tilhørende mediene eller mappene direkte.
- Sangtekster støtter fem LRC-spor: hovedtekst, oversettelse, romanisering og to andre språk. Filmontering støttes ikke lenger.
- `/Tree/...` spiller innhold fra `/root/tree`; `/admin` styrer mounts og innstillinger.
- `/table` viser besøksaktivitet og krever administratorpassord.
- `/302` er tilgjengelig med `R302=1`; `/api/v1` administrerer mounts eksternt.

## API

API-et er aktivert som standard; `V1=false` deaktiverer det. `API` tar kommaseparerte nøkler, for eksempel `aress,oprt`. Manglende eller tom verdi gir HTTP 502. API-et kan liste, vise, legge til og slette mount-oppføringer. Sletting fjerner oppføringen, ikke den eksterne filen. Se [API-veiledningen](API_no.md).

## Cloudflare, lagring og miljøvariabler

`wrangler.toml` inneholder D1-bindingen `D1`. For en annen konto må du opprette en D1-database og konfigurere et KV-navnerom kalt `KV`. `DB=d1` er standard; `DB=kv` bruker KV for mounts og besøkstema. Hvis ingen av dem finnes, brukes minnelagring. D1 oppretter tabeller for mounts, viderekoblinger, avspillingsfremdrift, besøkshendelser, innstillinger og tema automatisk.

`A`/`B`/`C` styrer introduksjonsmedier og varighet. `N`/`PI`/`VA` styrer navn, favicon og profil; `P` er administratorpassordet. `V1`/`API` styrer API-et, `R302` viderekoblinger og `T` skyleverandørens viderekoblingsatferd. `VP`/`AP` er bakgrunnsbilder og `VPS`/`APS` gjennomsiktighet. `WM` endrer Movi-undertekststørrelse; `PBN` endrer kontrollbjelkens gjennomsiktighet. `DB`/`D1`/`KV` velger lagring; `US`/`UI`/`UH`/`UD` konfigurerer Umami. `RP_HTTP_PORT` bruker `12067` som standard. Se [README på engelsk](README.en.md) for nøyaktige verdier.

## Teksting og språk

ASS kan angis med en offentlig HTTP(S)-adresse. MKV bruker som standard det første innebygde ASS-sporet; **H5 difficult playback** bruker Movi for videoen og lar deg velge innebygde spor. Lyd støtter synkroniserte LRC-filer; **Multilingual lyrics** gir fem LRC-URL-er: hovedtekst, oversettelse, romanisering og to ekstra språk. Serveren videresender forespørsler for å omgå vanlige CORS-begrensninger i nettleseren. Land og nettleserspråk kan velge språk; historiske språk og `lzh` velges manuelt.

## Struktur og lisens

Programkoden ligger i `src/`, statiske filer i `public/` og skript i `scripts/`. Re Players opprinnelige kode er MIT-lisensiert; avhengigheter har egne lisenser. Se [tredjepartsmerknader](../THIRD-PARTY-NOTICES.md), [latin](../README.md), [engelsk](README.en.md), [kinesisk](README.zh.md) og [japansk](README.ja.md).
