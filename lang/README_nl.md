# 🎬 Re Player (RP)

**Een linkgebaseerde mediabibliotheek gebouwd met Astro en Cloudflare Workers.**

## Over dit project

Beheerders koppelen externe video-, audio- en afbeeldingslinks aan virtuele paden onder `/root`. Bezoekers bladeren door de mappenstructuur en spelen media af in hun browser. Er wordt geen opslagprovider rechtstreeks gekoppeld en een eigen server is niet nodig.

## Snel starten

Vereist: Node.js 22 of hoger en npm of pnpm.

```sh
npm install
npm run local
```

De lokale dienst luistert standaard op `http://127.0.0.1:12067`; wijzig de poort met `RP_HTTP_PORT`. Het standaardbeheerderswachtwoord is `masteradmin`; wijzig het met `P` en meld je aan via `/admin`. Uitrollen naar Cloudflare Workers doe je met `npm run cf:deploy`.

## Functies en routes

- Video, audio en afbeeldingen afspelen; virtuele mounts onder `/root`.
- ASS-ondertitels via JASSUB/libass en gesynchroniseerde LRC-songteksten.
- 45 selecteerbare talen, vijf thema’s en bezoekersanalyse.
- `/` is de hoofdspeler; `/<map>/...` opent de bijbehorende media of mappen direct.
- Songteksten ondersteunen vijf LRC-sporen: hoofdtekst, vertaling, romanisering en twee andere talen. Bestandskoppelingen worden niet meer ondersteund.
- `/Tree/...` speelt inhoud van `/root/tree` af; `/admin` beheert mounts en instellingen.
- `/table` toont bezoekersactiviteit en vereist het beheerderswachtwoord.
- `/302` is beschikbaar met `R302=1`; `/api/v1` beheert mounts op afstand.

## API

De API staat standaard aan; `V1=false` schakelt haar uit. `API` bevat kommagescheiden sleutels, bijvoorbeeld `aress,oprt`. Als de waarde leeg of afwezig is, antwoorden verzoeken met HTTP 502. De API kan mountvermeldingen opvragen, bekijken, toevoegen en verwijderen. Verwijderen wist de vermelding, niet het externe bestand. Zie de [API-handleiding](API_nl.md).

## Cloudflare, opslag en variabelen

`wrangler.toml` bevat de D1-binding `D1`. Maak voor een ander account een D1-database en configureer ook een KV-namespace met de naam `KV`. `DB=d1` is de standaard; `DB=kv` gebruikt KV voor mounts en het bezoekersthema. Als beide ontbreken, wordt geheugenopslag gebruikt. D1-tabellen voor mounts, omleidingen, afspeelvoortgang, bezoekersgebeurtenissen, instellingen en thema worden automatisch aangemaakt.

`A`/`B`/`C` regelen introductiemedia en -duur. `N`/`PI`/`VA` regelen naam, favicon en huisstijl; `P` is het beheerderswachtwoord. `V1`/`API` regelen de API, `R302` omleidingen en `T` het omleidingsgedrag van cloudproviders. `VP`/`AP` zijn achtergrondafbeeldingen; `VPS`/`APS` hun dekking. `WM` wijzigt de grootte van Movi-ondertitels en `PBN` de transparantie van de bedieningsbalk. `DB`/`D1`/`KV` kiezen de opslag; `US`/`UI`/`UH`/`UD` stellen Umami in. `RP_HTTP_PORT` is standaard `12067`. De [Engelse README](README.en.md) beschrijft alle toegestane waarden.

## Ondertitels en taal

Geef voor ASS een openbare HTTP(S)-URL op. MKV gebruikt standaard de eerste ingebedde ASS-track; **H5 difficult playback** schakelt die video over naar Movi en maakt trackselectie mogelijk. Audio ondersteunt gesynchroniseerde LRC-bestanden; **Multilingual lyrics** biedt vijf LRC-URL’s: hoofdtekst, vertaling, romanisering en twee extra talen. De server stuurt ondertitel- en songtekstverzoeken door om gebruikelijke CORS-beperkingen van browsers te omzeilen. Land en browsertaal kunnen de taal kiezen; historische talen en `lzh` vereisen handmatige selectie.

## Structuur en licentie

Applicatiecode staat in `src/`, statische bestanden in `public/` en scripts in `scripts/`. De oorspronkelijke Re Player-code valt onder MIT; afhankelijkheden behouden hun eigen licenties. Zie de [meldingen van derden](../THIRD-PARTY-NOTICES.md), de [Latijnse README](../README.md), de [Engelse](README.en.md), [Chinese](README.zh.md) en [Japanse](README.ja.md).
