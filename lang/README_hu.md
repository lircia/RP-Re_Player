# 🎬 Re Player (RP)

**Hivatkozásalapú médiatár Astro és Cloudflare Workers használatával.**

## A projektről

Az adminisztrátor külső videó-, hang- és kép URL-eket csatol a virtuális `/root` útvonal alá. A látogatók böngészik a könyvtárfát, és a böngészőben játsszák le a médiát. A projekt nem csatol közvetlenül tárhelyszolgáltatót, és nincs szüksége saját szerverre.

## Gyors indítás

Node.js 22 vagy újabb, valamint npm vagy pnpm szükséges.

```sh
npm install
npm run local
```

A helyi szolgáltatás alapértelmezett címe `http://127.0.0.1:12067`; a port a `RP_HTTP_PORT` változóval módosítható. Az alapértelmezett adminjelszó `masteradmin`; a `P` változóval módosítsd, majd lépj be a `/admin` oldalon. Cloudflare Workersre a `npm run cf:deploy` paranccsal telepíthetsz.

## Funkciók és útvonalak

- Videó, hang és kép lejátszása; virtuális csatolások a `/root` alatt.
- ASS-felirat JASSUB/libass segítségével, valamint szinkronizált LRC dalszöveg.
- 45 választható nyelv, öt téma és látogatói statisztika.
- A `/` a főlejátszó; a `/<mappa>/...` közvetlenül nyitja a megfelelő médiát vagy mappát.
- A dalszövegek öt LRC-sávot támogatnak: főszöveg, fordítás, átírás és két további nyelv. A fájlcsatolás már nem támogatott.
- `/Tree/...` a `/root/tree` tartalmát játssza le; `/admin` kezeli a csatolásokat és beállításokat.
- `/table` látogatói aktivitást mutat, adminjelszót kér.
- `/302` a `R302=1` beállítással érhető el; `/api/v1` távoli csatoláskezelést ad.

## API

Az API alapértelmezésben engedélyezett; `V1=false` letiltja. Az `API` vesszővel elválasztott kulcsokat tartalmaz, például `aress,oprt`. Üres vagy hiányzó értéknél a kérés HTTP 502 választ kap. A műveletek: csatolási rekordok listázása, megtekintése, hozzáadása és törlése. A törlés a rekordot távolítja el, a távoli fájlt nem. Lásd az [API útmutatóját](API_hu.md).

## Cloudflare, tárolás és változók

A `wrangler.toml` tartalmazza a `D1` nevű D1-kötést. Másik fiókhoz hozz létre D1-adatbázist, és állíts be `KV` nevű KV-névteret. A `DB=d1` az alapértelmezés; a `DB=kv` KV-t használ a csatolásokhoz és a látogatói témához. Ha egyik sem érhető el, memóriatárolásra vált. A csatolások, átirányítások, lejátszási állapot, látogatói események, beállítások és témák D1-táblái automatikusan létrejönnek.

Az `A`/`B`/`C` a bevezető médiát és időtartamát állítja. Az `N`/`PI`/`VA` a nevet, favicont és arculatot; a `P` az adminjelszót adja meg. A `V1`/`API` az API-t, az `R302` az átirányításokat, a `T` a felhőszolgáltatók átirányítását vezérli. A `VP`/`AP` háttérképek, a `VPS`/`APS` az átlátszatlanságuk. A `WM` a Movi-felirat méretét, a `PBN` a vezérlősáv áttetszőségét állítja. A `DB`/`D1`/`KV` választ tárolást; az `US`/`UI`/`UH`/`UD` az Umamit konfigurálja. A `RP_HTTP_PORT` alapértéke `12067`. A pontos elfogadott értékeket az [angol README](README.en.md) tartalmazza.

## Feliratok és nyelvek

ASS-felirathoz nyilvános HTTP(S)-URL adható meg. Az MKV alapértelmezésben az első beágyazott ASS-sávot használja; a **H5 difficult playback** az adott videót Movira váltja, és lehetővé teszi a sáv kiválasztását. A hang szinkronizált LRC-t fogad; a **Multilingual lyrics** öt LRC URL-címet kínál: főszöveg, fordítás, átírás és két további nyelv. A szerver közvetíti ezeket a kéréseket a szokásos böngészős CORS-korlátozások elkerüléséhez. Az ország vagy a böngésző nyelve automatikusan választhat; a történeti nyelveket és az `lzh` nyelvet kézzel kell beállítani.

## Szerkezet és licenc

Az alkalmazáskód a `src/`, a statikus fájlok a `public/`, a szkriptek a `scripts/` könyvtárban találhatók. A Re Player eredeti kódja MIT licencű; a függőségek saját licenceik alatt maradnak. Lásd a [harmadik féltől származó értesítéseket](../THIRD-PARTY-NOTICES.md), valamint a [latin](../README.md), [angol](README.en.md), [kínai](README.zh.md) és [japán](README.ja.md) README-t.
