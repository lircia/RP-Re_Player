# 🎬 Re Player (RP)

**Miðla-safn af tenglum, gert með Astro ok Cloudflare Workers.**

## Um verkit

Stjórnandi tengir útlenda mynd-, hljóð- ok myndskeiðatengla undir ímyndaðri slóð `/root`. Gestir kanna tréð ok leika miðla í vafra. Eigi er geymsluveita tengd beint, né þarf sérstakan þjón.

## Skjót byrjun

Þarf Node.js 22 eða nýrra ok npm eða pnpm.

```sh
npm install
npm run local
```

Staðarþjónn hlýðir sjálfgefnum stað `http://127.0.0.1:12067`; breyttu gátt með `RP_HTTP_PORT`. Sjálfgefið stjórnandalykilorð er `masteradmin`; breyttu því með `P` ok gang inn á `/admin`. Settu á Cloudflare Workers með `npm run cf:deploy`.

## Eiginleikar ok leiðir

- Leik myndskeið, hljóð ok myndir; ger sýnilegar tengingar undir `/root`.
- ASS-textar með JASSUB/libass ok LRC-ljóð samstillt við tíma.
- 45 tungur at velja, fimm útlit ok gestatalning.
- `/` er hǫfuðspilari; `/<mappa>/...` opnar þau mið ok mǫppur.
- Ljóð hafa fimm LRC farvega: hǫfuð, þýðing, rómverskun ok tvá aðra tungu. Skrárs binding er eigi lengr.
- `/Tree/...` leikr miðla frá `/root/tree`; `/admin` stýrir tengingum ok stillingum.
- `/table` sýnir gestaverk ok krefst lykilorðs stjórnanda.
- `/302` er tiltækr með `R302=1`; `/api/v1` stýrir tengingum fjarlægt.

## API

API er sjálfgefið virk; `V1=false` sløkkvir henni. `API` tekur lykla skilda með kommum, svá sem `aress,oprt`. Ef lykill vantar eða er tómligr, svara beiðnir HTTP 502. API má telja, skoða, bæta við ok fella tengiskrár; eyðing feller skrána, eigi fjarlæga skrá. Sjá [API-leiðsögn](API_non.md).

## Cloudflare ok geymsla

`wrangler.toml` hefir D1-binding `D1`. Fyrir annan reikning, ger D1-gagnagrunn ok KV-rými nefnt `KV`. `DB=d1` er sjálfgefit; `DB=kv` notar KV fyrir tengingar ok gestasef. Ef hvorugt er tiltækt, geymir þjónn í minni. D1-töflur fyrir tengingar, tilvísanir, spilunarstöðu, gestaviðburði, stillingar ok útlit verða til sjálfkrafa.

## Umhverfisbreytur

`A`/`B`/`C` stýra inngangsefni ok lengd þess. `N`/`PI`/`VA` stýra nafni, favicon ok auðkenni; `P` er stjórnandalykilorð. `V1`/`API` stýra API, `R302` tilvísunum ok `T` skýjaveituhegðun. `VP`/`AP` eru bakgrunnsmyndir; `VPS`/`APS` ógagnsæi þeirra. `WM` breytir stærð Movi-texta; `PBN` gegnsæi stjórnröndar. `DB`/`D1`/`KV` velja geymslu; `US`/`UI`/`UH`/`UD` stilla Umami. `RP_HTTP_PORT` er sjálfgefit `12067`. Nákvæm gildi eru í [enskri leiðsögn](README.en.md).

## Textar ok tungur

Gef almennings HTTP(S)-slóð fyrir ASS. MKV leikr fyrsta innfellda ASS-spor sjálfgefit; **H5 difficult playback** velr Movi fyrir myndina ok leyfir sporval. Hljóð tekur samstillt LRC; **Multilingual lyrics** fimm LRC-slóðir gefr: aðalorð, þýðing, rómverskun ok tvær aðrar tungur. Þjónn miðlar beiðnum til at forðast venjuleg CORS-mörk vafra. Land eða vafratunga má velja tunguna; fornar tungur ok `lzh` þarf at velja handvirkt.

## Skrár ok leyfi

Forritskóði er í `src/`, stöðugar skrár í `public/` ok forskriftir í `scripts/`. Upprunakóði Re Player hefir MIT-leyfi; háðir hlutir halda sínum leyfum. Sjá [tilkynningar þriðja aðila](../THIRD-PARTY-NOTICES.md), [latneskt README](../README.md), [ensk](README.en.md), [kínverskt](README.zh.md) ok [japanskt](README.ja.md).
