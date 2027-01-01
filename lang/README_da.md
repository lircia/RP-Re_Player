# 🎬 Re Player (RP)

**Et linkbaseret mediebibliotek bygget med Astro og Cloudflare Workers.**

## Om projektet

Administratorer monterer eksterne video-, lyd- og billedlinks under den virtuelle sti `/root`. Besøgende gennemser mappetræet og afspiller medier i browseren. Projektet monterer ingen lagerudbyder direkte og kræver ingen dedikeret server.

## Hurtig start

Kræver Node.js 22 eller nyere samt npm eller pnpm.

```sh
npm install
npm run local
```

Den lokale tjeneste lytter som standard på `http://127.0.0.1:12067`; skift port med `RP_HTTP_PORT`. Standardadgangskoden til administratoren er `masteradmin`; ændr den med `P`, og log ind på `/admin`. Udrul til Cloudflare Workers med `npm run cf:deploy`.

## Funktioner og ruter

- Afspil video, lyd og billeder; opret virtuelle mounts under `/root`.
- ASS-undertekster via JASSUB/libass og synkroniserede LRC-sangtekster.
- 45 valgbare sprog, fem temaer og besøgsanalyse.
- `/` er hovedafspilleren; `/<mappe>/...` åbner de tilsvarende medier eller mapper direkte.
- Sangtekster understøtter fem LRC-spor: hovedtekst, oversættelse, romanisering og to andre sprog. Filmontering er ikke længere understøttet.
- `/Tree/...` afspiller indhold fra `/root/tree`; `/admin` styrer mounts og indstillinger.
- `/table` viser besøgsaktivitet og kræver administratoradgangskode.
- `/302` er tilgængelig, når `R302=1`; `/api/v1` administrerer mounts eksternt.

## API

API'en er aktiveret som standard; `V1=false` deaktiverer den. `API` indeholder kommaseparerede nøgler, f.eks. `aress,oprt`. En tom eller manglende nøgle giver HTTP 502. Endepunkterne kan liste, vise, tilføje og slette mountposter; sletning fjerner kun posten og ikke fjernfilen. Se [API-vejledningen](API_da.md).

## Cloudflare, lagring og variabler

`wrangler.toml` indeholder D1-bindingen `D1`. På en anden Cloudflare-konto skal du oprette en D1-database og konfigurere en KV-namespace med navnet `KV`. `DB=d1` er standard; `DB=kv` bruger KV til mounts og besøgstema. Uden tilgængelig D1/KV bruges hukommelsen. Tabeller til mounts, viderestillinger, afspilningsfremskridt, besøgsbegivenheder, indstillinger og tema oprettes automatisk i D1.

`A`/`B`/`C` styrer introindhold og varighed. `N`/`PI`/`VA` styrer navn, favicon og branding; `P` er administratoradgangskoden. `V1`/`API` styrer API'en, `R302` viderestillinger, og `T` cloud-udbyderens viderestillingsadfærd. `VP`/`AP` er baggrundsbilleder og `VPS`/`APS` deres opacitet. `WM` styrer Movi-undertekststørrelse, `PBN` kontrolbjælkens glasopacitet. `DB`/`D1`/`KV` vælger lagring; `US`/`UI`/`UH`/`UD` konfigurerer Umami. `RP_HTTP_PORT` har standardværdien `12067`. Se [den engelske vejledning](README.en.md) for præcise accepterede værdier.

## Medier og sprog

Videoer kan bruge en offentlig HTTP(S)-adresse til en ASS-fil. MKV bruger som standard det første indlejrede ASS-spor; **H5 difficult playback** skifter den pågældende video til Movi og giver adgang til de indlejrede spor. Lyd accepterer synkroniserede LRC-filer; **Multilingual lyrics** giver fem LRC-URL’er: hovedtekst, oversættelse, romanisering og to ekstra sprog. Serveren videresender undertekst- og sangtekstforespørgsler for at undgå almindelige CORS-begrænsninger. Land og browsersprog kan vælges automatisk; historiske sprog og `lzh` kræver manuelt valg.

## Kode og licens

Programkode ligger i `src/`, statiske filer i `public/` og scripts i `scripts/`. Re Players oprindelige kode er MIT-licenseret; afhængigheder har egne licenser. Se [tredjepartsmeddelelser](../THIRD-PARTY-NOTICES.md), [latin](../README.md), [engelsk](README.en.md), [kinesisk](README.zh.md) og [japansk](README.ja.md).
