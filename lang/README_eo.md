# 🎬 Re Player (RP)

**Ligila plurmedia biblioteko konstruita per Astro kaj Cloudflare Workers.**

## Pri la projekto

Administranto aldonas eksterajn ligilojn al filmetoj, sonoj kaj bildoj sub la virtuala vojo `/root`. Vizitantoj foliumas la arbon kaj ludas la enhavon en la retumilo. Neniu stokadservo estas rekte muntita kaj aparta servilo ne necesas.

## Rapida komenco

Bezonatas Node.js 22 aŭ pli nova kaj npm aŭ pnpm.

```sh
npm install
npm run local
```

La loka servo aŭskultas defaŭlte ĉe `http://127.0.0.1:12067`; ŝanĝu la pordon per `RP_HTTP_PORT`. La defaŭlta administra pasvorto estas `masteradmin`; ŝanĝu ĝin per `P` kaj ensalutu ĉe `/admin`. Por liveri al Cloudflare Workers rulu `npm run cf:deploy`.

## Trajtoj kaj paĝoj

- Ludu filmetojn, sonojn kaj bildojn; kreu virtualajn muntopunktojn sub `/root`.
- ASS-subtekstoj per JASSUB/libass kaj sinkronigitaj LRC-kantotekstoj.
- 45 elekteblaj lingvoj, kvin etosoj kaj vizitanta analitiko.
- `/` estas la ĉefa ludilo; `/<dosierujo>/...` malfermas la respondajn aŭdvidaĵojn aŭ dosierujojn rekte.
- Kantotekstoj subtenas kvin LRC-spurojn: ĉefan, tradukon, romanigon kaj du pliajn lingvojn. Dosiera aliĝo ne plu estas subtenata.
- `/Tree/...` ludas la enhavon de `/root/tree`; `/admin` administras muntadojn kaj agordojn.
- `/table` montras vizitantan agadon kaj postulas administran pasvorton.
- `/302` disponeblas kiam `R302=1`; `/api/v1` administras muntadojn distance.

## API

La API estas ŝaltita defaŭlte; `V1=false` malŝaltas ĝin. `API` enhavas ŝlosilojn apartigitajn per komoj, ekzemple `aress,oprt`. Se ĝi mankas aŭ estas malplena, petoj ricevas HTTP 502. La API povas listigi, montri, aldoni kaj forigi muntajn registrojn; forigo ne forigas la foran dosieron. Vidu la [API-gvidilon](API_eo.md).

## Cloudflare, datumkonservado kaj variabloj

`wrangler.toml` enhavas D1-ligon nomitan `D1`. Por alia konto kreu D1-datumbazon kaj agordu ankaŭ KV-nomon `KV`. `DB=d1` estas la defaŭlto; `DB=kv` uzas KV por muntadoj kaj la vizitanta etoso. Sen D1 kaj KV la servo uzas memoron. D1 aŭtomate kreas tabelojn por muntadoj, alidirektoj, reprodukta progreso, vizitantaj eventoj, agordoj kaj etoso.

`A`/`B`/`C` regas enkondukan enhavon kaj daŭron. `N`/`PI`/`VA` regas nomon, favicon kaj markigon; `P` estas la administra pasvorto. `V1`/`API` regas la API, `R302` alidirektojn kaj `T` la alidirektan konduton de nubaj servoj. `VP`/`AP` estas fonbildoj, `VPS`/`APS` ilia opakeco. `WM` agordas Movi-subtekstgrandecon, `PBN` la travideblecon de la regobreto. `DB`/`D1`/`KV` elektas stokadon; `US`/`UI`/`UH`/`UD` agordas Umami. `RP_HTTP_PORT` defaŭltas al `12067`. La [angla gvidilo](README.en.md) listigas precizajn akceptatajn valorojn.

## Subtekstoj kaj lingvo

Por ASS donu publikan HTTP(S)-URL-on. MKV defaŭlte uzas la unuan enkonstruitan ASS-trakon; **H5 difficult playback** uzas Movi por tiu filmeto kaj ebligas elekti enkonstruitajn trakojn. Sonaj dosieroj subtenas sinkronigitajn LRC-tekstojn; **Multilingual lyrics** havas kvin LRC-adresojn: ĉefan tekston, tradukon, latinigon kaj du pliajn lingvojn. La servilo prokurilas petojn por eviti kutimajn retumilajn CORS-limigojn. Lando kaj retumila lingvo povas elekti lingvon; historiaj lingvoj kaj `lzh` postulas manan elekton.

## Dosieroj kaj permesilo

La aplikaĵa fontkodo troviĝas en `src/`, statikaj dosieroj en `public/`, kaj skriptoj en `scripts/`. La origina fontkodo de Re Player estas laŭ MIT; dependaĵoj konservas siajn proprajn permesilojn. Legu la [avizojn pri triaj partoj](../THIRD-PARTY-NOTICES.md), la [latinan README](../README.md), [anglan](README.en.md), [ĉinan](README.zh.md) kaj [japanan](README.ja.md).
