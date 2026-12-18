# 🎬 Re Player (RP)

**Knihovna médií založená na odkazech, vytvořená pomocí Astro a Cloudflare Workers.**

## O projektu

Správce připojuje adresy videí, audia a obrázků pod virtuální cestu `/root`. Návštěvníci procházejí strom a přehrávají obsah v prohlížeči. Projekt nepřipojuje přímo žádného poskytovatele úložiště; běží na Astro a Cloudflare Workers bez vlastního serveru.

## Rychlý start

Požadavky: Node.js 22 nebo novější a npm či pnpm.

```sh
npm install
npm run local
```

Místní server standardně naslouchá na `http://127.0.0.1:12067`; port změníte pomocí `RP_HTTP_PORT`. Výchozí heslo správce je `masteradmin`; změňte je proměnnou `P`. Přihlaste se na `/admin`. Nasazení na Cloudflare Workers spustíte příkazem `npm run cf:deploy`.

## Funkce

- Přehrávání videa, audia a obrázků a virtuální mounty odkazů pod `/root`.
- Titulky ASS vykreslované přes JASSUB/libass a synchronizované texty LRC.
- 45 volitelných jazyků a pět motivů: Default, Retro, Azure, New Blue a Light Gray.
- `/table` zaznamenává návštěvy; `/admin` spravuje mounty, motivy a nastavení.
- Ukládání do D1 s náhradním úložištěm v paměti; volitelná analytika Umami.
- Vzdálená správa mountů přes `/api/v1`.

## Veřejné cesty

| Cesta | Účel |
| --- | --- |
| `/Loading` | Výběr jazyka a vstup do knihovny |
| `/Local` | Knihovna médií pro návštěvníky |
| `/Local/Pash/...` | Zobrazované adresy mountů |
| `/Tree/...` | Nativní přehrávač pro `/root/tree` |
| `/admin` | Správa mountů a nastavení |
| `/table` | Analytika návštěv; vyžaduje heslo správce |
| `/302` | Správce přesměrování při `R302=1` |
| `/api/v1` | API vzdálených mountů; [dokumentace API](API_cs.md) |

API je ve výchozím stavu zapnuté; `V1=false` je vypne. Do `API` zadejte klíče oddělené čárkami, například `aress,oprt`. Prázdná nebo chybějící hodnota vrací HTTP 502. API umí mounty vypsat, zobrazit, přidat a odebrat; odstraní se pouze záznam, nikoli vzdálený soubor.

## Cloudflare a úložiště

Konfigurace `wrangler.toml` obsahuje binding D1 `D1`. Pro jiný účet vytvořte databázi D1 a upravte její název a ID; v Cloudflare nastavte také KV namespace `KV`. `DB=d1` je výchozí, `DB=kv` používá KV pro mounty a motiv návštěvníků. Bez obou bindingů se použije paměť. Tabulky D1 pro mounty, přesměrování, průběh přehrávání, události, nastavení a motiv se vytvářejí automaticky.

## Proměnné prostředí

`A`, `B`, `C` nastavují úvodní média a dobu přehrávání. `N`, `PI`, `VA` nastavují název, favicon a značku; `P` je heslo správce. `V1` a `API` řídí API, `R302` přesměrování a `T` chování přesměrování poskytovatelů cloudu. `VP`/`AP` jsou obrázky pozadí, `VPS`/`APS` jejich krytí. `WM` mění velikost titulků Movi, `PBN` krytí ovládací lišty. `DB`, `D1`, `KV` volí úložiště. `US`, `UI`, `UH`, `UD` konfigurují Umami. Výchozí místní port `12067` nastavuje `RP_HTTP_PORT`. Přesné hodnoty najdete v [anglické dokumentaci](README.en.md).

## Titulky, texty písní a jazyk

K videu lze zadat veřejnou HTTP(S) adresu souboru ASS. MKV standardně použije první vloženou stopu ASS; volba **H5 difficult playback** přepne dané video na Movi a zpřístupní výběr vložených stop. Audio může používat synchronizované LRC; **Bilingual lyrics** přidá druhý jazyk. Server požadavky na titulky a texty zprostředkovává kvůli běžným omezením CORS. Jazyk se může zvolit podle země nebo prohlížeče; historické jazyky a `lzh` vybírejte ručně.

## Struktura a licence

Kód aplikace je v `src/`, statické soubory v `public/` a skripty v `scripts/`. Původní zdroj Re Player má licenci MIT; závislosti mají vlastní licence. Viz [oznámení třetích stran](../THIRD-PARTY-NOTICES.md), [latinské README](../README.md), [anglické](README.en.md), [čínské](README.zh.md) a [japonské](README.ja.md).
