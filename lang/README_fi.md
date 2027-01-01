# 🎬 Re Player (RP)

**Linkkeihin perustuva mediakirjasto, joka on rakennettu Astrolla ja Cloudflare Workersilla.**

## Tietoja

Ylläpitäjä liittää ulkoiset video-, ääni- ja kuvalinkit virtuaalisen `/root`-polun alle. Vierailijat selaavat hakemistoa ja toistavat median selaimessa. Tallennuspalvelua ei liitetä suoraan, eikä omaa palvelinta tarvita.

## Aloitus

Tarvitset Node.js-version 22 tai uudemman sekä npm:n tai pnpm:n.

```sh
npm install
npm run local
```

Paikallinen palvelu kuuntelee oletusarvoisesti osoitteessa `http://127.0.0.1:12067`; vaihda porttia asetuksella `RP_HTTP_PORT`. Ylläpitäjän oletussalasana on `masteradmin`; muuta se asetuksella `P` ja kirjaudu osoitteessa `/admin`. Ota käyttöön Cloudflare Workersissa komennolla `npm run cf:deploy`.

## Ominaisuudet ja reitit

- Videoiden, äänen ja kuvien toisto sekä virtuaaliset liitokset `/root`-polun alla.
- ASS-tekstitykset JASSUB/libassilla ja ajastetut LRC-sanoitukset.
- 45 valittavaa kieltä, viisi teemaa ja kävijätilastot.
- `/` on pääsoitin; `/<kansio>/...` avaa vastaavat mediat tai kansiot suoraan.
- Sanoitukset tukevat viittä LRC-raitaa: pääteksti, käännös, romanisaatio ja kaksi muuta kieltä. Tiedostojen liittäminen on poistettu käytöstä.
- `/Tree/...` toistaa `/root/tree`-sisältöä; `/admin` hallitsee liitoksia ja asetuksia.
- `/table` näyttää kävijätoiminnan ja vaatii ylläpitäjän salasanan.
- `/302` toimii, kun `R302=1`; `/api/v1` hallitsee liitoksia etänä.

## API

API on oletusarvoisesti käytössä; `V1=false` poistaa sen käytöstä. `API` sisältää pilkuin erotetut avaimet, esimerkiksi `aress,oprt`. Tyhjä tai puuttuva avain tuottaa HTTP 502 -vastauksen. API listaa, näyttää, lisää ja poistaa liitosmerkintöjä; poisto ei poista etätiedostoa. Katso [API-ohje](API_fi.md).

## Cloudflare, tallennus ja asetukset

`wrangler.toml` sisältää D1-sidonnan `D1`. Toisella tilillä luo D1-tietokanta ja KV-nimiavaruus `KV`. `DB=d1` on oletus; `DB=kv` käyttää KV:tä liitoksiin ja kävijäteemaan. Jos kumpaakaan ei ole, käytetään muistia. D1 luo automaattisesti taulut liitoksille, uudelleenohjauksille, toiston etenemiselle, kävijätapahtumille, asetuksille ja teemalle.

`A`/`B`/`C` määrittävät aloitusmedian ja keston. `N`/`PI`/`VA` määrittävät nimen, faviconin ja brändäyksen; `P` on ylläpitäjän salasana. `V1`/`API` määrittävät API:n, `R302` uudelleenohjaukset ja `T` pilvipalvelujen uudelleenohjauskäytöksen. `VP`/`AP` ovat taustakuvia ja `VPS`/`APS` niiden peittävyyttä. `WM` säätää Movi-tekstityksen kokoa ja `PBN` ohjauspalkin läpinäkyvyyttä. `DB`/`D1`/`KV` valitsevat tallennuksen; `US`/`UI`/`UH`/`UD` määrittävät Umamin. `RP_HTTP_PORT`-oletus on `12067`. Tarkat arvot ovat [englanninkielisessä ohjeessa](README.en.md).

## Media ja kielet

ASS-tekstitykselle voi antaa julkisen HTTP(S)-osoitteen. MKV käyttää oletuksena ensimmäistä sisäistä ASS-raitaa; **H5 difficult playback** vaihtaa kyseisen videon Moviin ja sallii sisäisten raitojen valinnan. Ääni tukee synkronoituja LRC-tiedostoja; **Multilingual lyrics** tarjoaa viisi LRC-URL-osoitetta: pääteksti, käännös, romanisointi ja kaksi muuta kieltä. Palvelin välittää tekstitys- ja sanoituspyynnöt tavallisten selaimen CORS-rajoitusten kiertämiseksi. Maa tai selaimen kieli voi valita kielen; historialliset kielet ja `lzh` valitaan käsin.

## Rakenne ja lisenssi

Sovelluksen lähdekoodi on `src/`-hakemistossa, staattiset tiedostot `public/`-hakemistossa ja skriptit `scripts/`-hakemistossa. Re Playerin alkuperäinen koodi on MIT-lisensoitu; riippuvuuksilla on omat lisenssinsä. Katso [kolmansien osapuolten ilmoitukset](../THIRD-PARTY-NOTICES.md), [latina](../README.md), [englanti](README.en.md), [kiina](README.zh.md) ja [japani](README.ja.md).
