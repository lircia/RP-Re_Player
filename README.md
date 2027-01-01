<p align="center">
  <img src="public/site-icon.png" width="120" alt="Re Player logo" />
</p>

<div align="center">

# 🎬 Re Player (RP)

**Bibliotheca instrumentorum vinculis innixa, Astro et Cloudflare Workers exstructa**

Latina · [日本語](lang/README.ja.md) · [简体中文](lang/README.zh.md) · [English](lang/README.en.md)

<details>
<summary>Plures linguae</summary>

[Português](lang/README_pt.md) · [Español](lang/README_es.md) · [Ελληνικά](lang/README_el.md) · [Русский](lang/README_ru.md) · [한국어](lang/README_ko.md) · [हिन्दी](lang/README_hi.md) · [Tiếng Việt](lang/README_vi.md) · [Українська](lang/README_uk.md) · [Bahasa Indonesia](lang/README_id.md) · [Bahasa Melayu](lang/README_ms.md) · [Italiano](lang/README_it.md) · [Deutsch](lang/README_de.md) · [Nederlands](lang/README_nl.md) · [Svenska](lang/README_sv.md) · [Dansk](lang/README_da.md) · [Čeština](lang/README_cs.md) · [Français](lang/README_fr.md) · [Polski](lang/README_pl.md) · [فارسی](lang/README_fa.md) · [עברית](lang/README_he.md) · [مصرى](lang/README_arz.md) · [Magyar](lang/README_hu.md) · [Suomi](lang/README_fi.md) · [Norsk](lang/README_no.md) · [اردو](lang/README_ur.md) · [বাংলা](lang/README_bn.md) · [தமிழ்](lang/README_ta.md) · [Oʻzbekcha](lang/README_uz.md) · [Кыргызча](lang/README_ky.md) · [Монгол](lang/README_mn.md) · [ไทย](lang/README_th.md) · [Türkçe](lang/README_tr.md) · [Қазақша](lang/README_kk.md) · [العربية](lang/README_ar.md) · [संस्कृतम्](lang/README_sa.md) · [Ἑλληνικὴ ἀρχαία](lang/README_grc.md) · [Ænglisc](lang/README_ang.md) · [Norrœnt mál](lang/README_non.md) · [Esperanto](lang/README_eo.md) · [繁體中文](lang/README_zh-TW.md) · [文言文](lang/README_lzh.md)
</details>

[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Astro](https://img.shields.io/badge/Astro-7-orange)](https://astro.build)
[![Node](https://img.shields.io/badge/node-%3E%3D22-brightgreen)](https://nodejs.org)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-f38020?logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/)

</div>

---

## 📝 De proiecto

Re Player est **bibliotheca instrumentorum vinculis innixa**. Administrator instrumenta vimea, sonos et imagines externas sub directorio virtuali `/root` apponit, et visitatores arborem ad laevam explorant dum instrumenta in lusore navigatri ad dextram exsequuntur. Nullus horreorum directe apponitur. Proiectum in **Astro + Cloudflare Workers** currit, nullo servo proprio necessario.

**Repositorium**: [github.com/lircia/RP-Re_Player](https://github.com/lircia/RP-Re_Player)

> [!NOTE]
> Fons originalis Re Player sub **MIT** licentia praebetur. Partes tertiae suas proprias licentias et notationes retinent.
>
> Proiectum includit `movi-player` 0.4.1, quod sub Apache License 2.0 una cum partibus tertiis enumeratis distribuitur. Vide [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) et [textum licentiae movi-player](THIRD-PARTY-NOTICES) inclusum pro notationibus applicandis.

## 🚀 Initium celer

### Requisita

- **Node.js ≥ 22** (ab Astro 7 postulatum)
- **npm** vel **pnpm**

### Cursus localis

> [!NOTE]
> Cursus localis per `Local.cmd` in repositorio principali imperfectus est et solum ab eodem computatro attingi potest. Pro accessu ab aliis machinis in rete locali, utere ramo `Local` huius repositorii, qui ad usum in rete locali destinatur.

```bash
npm install
npm run local
```

Ex more servitium ad `http://127.0.0.1:12067` per HTTP auscultat. Portum `RP_HTTP_PORT` mutare potes. In Debian/Linux, interfacies interactiva dev Wrangler disactivata est.

Prima tessera administratoris est `masteradmin`. Aperi `/admin` manu ut intrare possis; vim variabilem `P` pone ut tesseram mutes.

### Dimissio ad Cloudflare Workers

```bash
npm run cf:deploy
```

Nihil mutandum est in mandato aedificationis Cloudflare.

## ✨ Proprietates

- **🎞️ Exsecutio multiformium** — vimea, sonus et imagines in uno lusore
- **🗂️ Pseudo-appositiones vinculorum** — quodlibet instrumentum externum sub via fixa `/root` appone
- **📝 Subtituli ASS** — in navigatro per JASSUB/libass redduntur, cum subsidiis fontium SC/JP inclusis
- **🎤 Lyrica LRC** — illustratio synchronica in tempore reali cum vestigiis bilinguibus optionalibus
- **🌍 Linguae multae** — 45 electiones; lingua navigatri et patriae automatice agnoscuntur ubi congruit, electio manualis semper praesto est
- **📊 Analytica visitatorum** — `/table` ostendit eventus visitationum, directoriorum, instrumentorum et exsecutionum
- **🌗 Quinque themata** — Default, Retro, Azure, New Blue, Light Gray, uno puncto administratoris commutata
- **🔒 Tuta tessera** — `/admin` et `/table` tesseram administratoris postulant
- **💾 D1 persistentia** — ad memoriam internam redit cum D1 non adest
- **📈 Umami analytica** — integratio [Umami](https://umami.is) optionalis
- **🔌 API remota** — `/api/v1` appositiones cum clavibus API administrat; vide documenta API

## 🌐 Viae publicae

| Via | Propositum |
| --- | --- |
| `/` | Animatio introitus; machinae mobiles ad `/Local` eunt |
| `/Re` | Pagina animationis introitus (instrumentum externum introductorium, deinde `/Loading`) |
| `/Loading` | Elige linguam, deinde `Start` ut paginam visitatoris intres |
| `/Local` | Bibliotheca instrumentorum visitatoris ordinaria |
| `/Local/Pash/...` | URL pseudo-appositionum ordinariarum |
| `/Tree/...` | Pagina lusoris nativi pro instrumentis sub `/root/tree` appositis |
| `/table` | Pagina analyticae visitatorum (tesseram administratoris postulat) |
| `/admin` | Consolatio administratoris (pseudo-appositiones, themata, optiones) |
| `/302` | Administrator redirectorum appositionis; praesto est cum `R302=1` |
| `/api/v1` | API appositionum remotarum; vide [API.md](API.md) |

`Tree` in eodem gradu ac `Local` stat, sed in indice Local ordinario non ostenditur; primum locum ut `/tree` in consola administratoris inscribe.

## 🔌 API

`/api/v1` operationes remotas enumerandi, inspiciendi, delendi et addendi pro pseudo-appositionibus praebet. Ex more activa est et clave `API` tuta. Vide [API.md](API.md) pro punctis terminalibus, campis petitionis, exemplis et codicibus errorum.

## ☁️ Cloudflare D1

Proiectum iam nexum D1 activum in `wrangler.toml` habet. Cum ad alium rationem Cloudflare dimittis, crea basim datorum D1 et substitue `database_name` et `database_id`:

```toml
[[d1_databases]]
binding = "D1"
database_name = "your-database-name"
database_id = "your-cloudflare-d1-database-id"
```

RP tabulas sequentes automatice creat et amplificat:

| Tabula | Propositum |
| --- | --- |
| `rp_pseudo_links` | Informationes pseudo-appositionum |
| `rp_redirect_mounts` | Regulae redirectorum 302 optionales |
| `rp_media_visitors` | Progressus et statistica completionis instrumentorum per visitatorem |
| `rp_visitor_events` | Eventus visitationum, directoriorum, instrumentorum et exsecutionum |
| `rp_settings` | Variabiles ambitus servatae |
| `rp_visitor_theme` | Thema visitatorum paginae publicae |

Nomen nexus D1 manere debet `D1`. Etiam in ambitu Cloudflare nexum spatii nominum KV nomine `KV` configura; noli identitatem spatii KV vacuam in hoc repositorio committere.

## 🔧 Variabiles ambitus

| Variabilis | Propositum |
| --- | --- |
| `A` | URL instrumenti externi ante paginam visitatoris ostensi |
| `B` | Tempus maximum ostensionis/exsecutionis pro `A` et `C`, in secundis; praedefinitum `4.2`. Valores vacui, nulli, negativi aut invalidi animationem introitus omittunt |
| `C` | URL soni externi optionalis una cum `A` exsecuti; sonum vimei `A` mutum reddit cum ponitur |
| `N` | Textus notae visitatoris et administratoris et titulus navigatri; praedefinitum `Re-Player`. Textus notae visitatoris colore iridis manet |
| `PI` | URL imaginis faviconis HTTP(S) optionalis; ex more vacuus et ad `/site-icon.png` redit si onerari non potest |
| `VA` | Nota visitatoris in summo laevo: `0` iconem et textum celat, `1` iconem ostendit, `1.5` textum ostendit, `2` utrumque ostendit; praedefinitum `2`, valores invalidi `2` utuntur |
| `P` | Tessera administratoris |
| `V1` | `/api/v1` permittit: `true` (praedefinitum), vacuum aut absens permittit; `false` prohibet |
| `API` | Claves API virgula separatae, exempli gratia `aress,oprt`; vacuum aut absens significat nullam clavem configuratam esse et petitiones API `502` reddunt |
| `R302` | Functio redirectorum appositionis et administrator `/302`: `1` eam permittit; `0` aut vacuum eam prohibet (praedefinitum `0`) |
| `T` | Mores redirectorum provisorum nubis Sinensium permittit/prohibet; permittitur nisi `0`, `false`, `off`, `no` aut `disabled` ponatur |
| `RP_HTTP_PORT` | Portus HTTP localis auscultationis; praedefinitum `12067` |
| `VP` | Imago fundi paginae visitatoris: URL HTTP(S), aut via absoluta fasciculi localis cum `Local.cmd` |
| `AP` | Imago fundi paginae administratoris: URL HTTP(S), aut via absoluta fasciculi localis cum `Local.cmd` |
| `VPS` | Opacitas imaginis fundi visitatoris in centesimis; praedefinitum `100` |
| `APS` | Opacitas imaginis fundi administratoris in centesimis; praedefinitum `100` |
| `WM` | Multiplicator magnitudinis subtitulorum Movi; praedefinitum `0.6` (intervallum acceptum `0.1`–`3`) |
| `PBN` | Opacitas fundi vitrei regulae imperii vimei; praedefinitum `0.12` (`0` diaphana, `1` opaca) |
| `DB` | Electio reponendi pro pseudo-appositionibus et themate visitatorum: `d1` aut `kv`; praedefinitum `d1` |
| `D1` | Nexus D1 optionalis; necessarius pro analytica et pro copia D1 datorum KV |
| `KV` | Nexus spatii nominum KV optionalis; adhibetur pro pseudo-appositionibus et themate visitatorum solum cum `DB=kv` et nexus existat |
| `US` | URL scripti Umami |
| `UI` | ID situs Umami |
| `UH` | URL hostis Umami optionalis |
| `UD` | Index dominiorum Umami optionalis |

Quando D1 adest, RP `rp_settings` ex nexibus non vacuis `A`, `C`, `P`, `US`, `UI`, `UH` et `UD` seminat, cum claves eorum `env:VARIABLE` desunt; valores repositi in dimissionibus posterioribus prioritatem habent. `B`, `N`, `PI`, `T`, `RP_HTTP_PORT`, `WM`, `PBN`, `VP`, `AP`, `VPS` et `APS` in tempore exsecutionis directe leguntur neque in D1 servantur. Opacitas imaginis fundi solum postquam imago oneratur applicatur; imago deficiens ad fundum solidum paginae redit. Dimissiones Cloudflare URL imaginis HTTP(S) uti debent. Viae locales absolutae solum ab imperfecto cursu `Local.cmd` sustinentur, qui variabiles ex `.env` legit et fasciculos configuratos per auxilium ad `127.0.0.1` ligatum ministrat; in Windows, viae cum virgula obliqua ut `S:/Images/background.jpg` quaestiones evasionis fugiunt. `keep_vars = true` etiam prohibet quominus Wrangler variabiles in tabula administrationis Cloudflare configuratas deleat.

Vincula pseudo-appositionum et thema visitatorum KV solum adhibent cum `DB` ad `kv` ponitur et nexus `KV` existat; alioquin ad D1 cum ligatur, aut ad memoriam internam cum neuter nexus adest, redeunt. Progressus exsecutionis, analytica, eventus visitatorum, optiones et status migrationis in D1 manent cum ligatur. In modo KV, mutationes appositionum administratoris et commutationes thematum solae operationes sunt quae KV scribunt. Copiae D1 ex KV post eas mutationes leguntur et solum cum contentum servatum differt renovantur; lectiones ordinariae numquam KV scribunt neque data D1 in KV restituunt. Pagina `/setup` horologium vivum, IP petitionis, nomen hostis, thema visitatorum, reponendum pseudo-appositionum, statum temporis exsecutionis et `colo` Cloudflare cum praesto est ostendit, sine credentialibus aut identitatibus nexuum patefactis. Status `Unknow` colore rubro ostendit cum D1 non ligatur.

## 📖 Singula

### Subtituli ASS

Cum vimeum addis, URL publicum HTTP(S) ad fasciculum subtitulorum `.ass` insere. RP subtitulum configuratum per suum punctum terminalem publicum subtitulorum legit, restrictiones CORS navigatri ordinarias vitans. Lusor parvas copias Noto Sans pro characteribus ab unoquoque subtitulo adhibitis petit; fontes SC/JP inclusi ut subsidium manent cum servitium fontium non adest. Magnitudines ASS pro Sinica, Iaponica, Anglica aliisque sermonibus respective 62, 52 et 56 sunt; Anglica EB Garamond utitur. Movi multiplicatorem praedefinitum `0.6` adhibet, et magnitudinem Iaponicam ad 48 minuit; color eius subtitulorum praedefinitus albus est. Fons subtitulorum tamen ex Cloudflare Workers attingi debet.

Fasciculi MKV sine subtitulo externo prima vestigia ASS inclusa ex more utuntur. **Exsecutionem difficilem H5** in consola administratoris permittens solum illud vimeum ad [movi-player](https://github.com/MrUjjwalG/movi-player) commutat, quod vestigia Matroska in navigatro legit et selectorem subtitulorum pro omnibus vestigiis inclusis praebet. Vimea quibus haec optio prohibita est via nativa HTML5/JASSUB exsistente utuntur. Subtituli ASS externi in via Movi in WebVTT navigatro compatiblem convertuntur; plena formatio ASS in via nativa manet. Movi petitionibus HTTP Range pro oneratione progressiva utitur, ergo procurator instrumentorum responsa `206 Partial Content` superiora servat et condicionem pro puncto terminali instrumentorum prohibet. Vide [mores petitionum Range](https://developers.cloudflare.com/cache/reference/range-requests/) et [limites Workers Cache](https://developers.cloudflare.com/workers/cache/limitations/) Cloudflare: Workers Cache responsum Worker quod iam `206` est non servat, ergo noli hoc punctum terminale cogere ut `200` syntheticum reddat.

`WM` pone ut multiplicatorem magnitudinis subtitulorum Movi mutes (praedefinitum `0.6`, intervallum acceptum `0.1`–`3`). `PBN` pone ut opacitatem fundi vitrei regulae imperii vimei mutes (praedefinitum `0.12`; `0` diaphana est et `1` opaca).

### Viae lusoriae directa

RP separat vias publicas secundum modum lusoris: vimea ordinaria et vimea **self-select** ad `/api/v2/video/...` utuntur; vimea quae **PlaysVideo** eligunt ad `/api/v3/video/...`; vimea quae **Movi** eligunt ad `/api/v5/video/...`. Sonus ad `/api/v2/voice/...` et imagines ad `/api/re/pics/...` utuntur. Responsum API viam aptam in campo `mediaUrl` reddit.

Via abscondita `/api/v4/video/...` solum hic memoratur et manu adhibenda est pro vimeo quod per viam v2 praesto est. Nunc eandem rationem procurationis ac v2 adhibet neque subtitulum in vimeum urit. Si eidem appositioni subtitulus externus configuratus est, `/api/v4/sub/...` cum eadem via fasciculi subtitulum ipsum reddit; exempli gratia `/api/v4/video/cinemata/exemplum.mkv` cum `/api/v4/sub/cinemata/exemplum.mkv` congruit. Via subtituli `404` reddit si appositio subtitulum externum non habet aut per v2 praesto non est.

### Lyrica LRC

Cum sonum addis, URL publicum HTTP(S) `.lrc` pro lyricis synchronis insere. Permitte **Lyrica bilingua** ut fasciculum linguae secundae addas. RP utrumque fasciculum procurat ut restrictiones CORS vitet, versum currentem in tempore reali illustrat et volvit, et lyrica Sinica detecta supra versum linguae peregrinae ponit. Si detectio linguae incerta est, fasciculus alterius linguae supra fasciculum praedefinitum apparet. Unum LRC duos versus eodem tempore habens automatice adaptatur.

### Lingua automatica

RP patriam visitatoris primum determinat et linguam congruentem eligit; lingua navigatri subsidium est. Quadraginta quinque linguae manu eligi possunt. Linguae historicae, lingua Latina atque lingua litteraria Sinica (`lzh`) recognitione automatica excluduntur. `lzh` lingua separata est, neque in grege Sinico ponitur. Electio servatur in reponendo locali et crustulo `rp_l`. Crustula `rp_p_*` per instrumentum viam et positionem soni/videi servant.

## 📁 Structura directoriorum

```
RP-Re_Player
├── src/                        # Fons codicis
│   ├── layouts/                # Formae paginarum
│   ├── lib/                    # Logica negotii (pseudo-appositiones, subtituli, lyrica, themata…)
│   ├── pages/                  # Paginae viarum
│   │   ├── 404.astro
│   │   ├── Loading.astro
│   │   ├── Re.astro
│   │   ├── admin.astro
│   │   ├── index.astro
│   │   ├── setup.astro
│   │   ├── table.astro
│   │   ├── api/                # Puncta terminalia API
│   │   │   ├── admin/          # API administratoris
│   │   │   └── public/         # API visitatorum/publica
│   │   ├── Local/              # Via bibliothecae instrumentorum visitatoris
│   │   └── tree/               # Via lusoris nativi
│   ├── styles/                 # Styli globales et thematum
│   │   └── themes/             # Themata visitatorum praedefinita et grisea clara
│   └── types/                  # Definitiones typorum
├── public/                     # Bona statica (fontes, icon, poster)
├── scripts/                    # Scripta aedificationis et cursus localis
├── third-party-licenses/       # Textus licentiarum partium tertiarum
├── .env.example                # Exemplum variabilium temporis exsecutionis
├── .gitignore
├── LICENSE                     # Licentia principalis proiecti (MIT)
├── Local.cmd                   # Programma cursus localis
├── THIRD-PARTY-NOTICES         # Attributiones et notationes partium tertiarum
├── README.md                   # Documenta Latina
├── lang/README.en.md                # Documenta Anglica
├── lang/README.zh.md                # Documenta Sinica
├── lang/README.ja.md                # Documenta Iaponica
├── API.md                      # Documenta API Latina
├── lang/API_en.md                   # Documenta API Anglica
├── lang/API_zh.md                   # Documenta API Sinica
├── lang/API_jp.md                   # Documenta API Iaponica
├── lang/                       # README et documenta API in aliis linguis
├── astro.config.mjs            # Configuratio Astro
├── wrangler.toml               # Configuratio Cloudflare
└── package.json                # Dependentiae proiecti
```

## 🙏 Gratiae

- [Astro](https://astro.build) — compages interretialis
- [JASSUB](https://github.com/ThaUnknown/jassub) / [libass](https://github.com/libass/libass) — redditio subtitulorum ASS
- [movi-player](https://github.com/MrUjjwalG/movi-player) — lusor instrumentorum
- [PlaysVideo](https://github.com/kzahel/playsvideo) — exsecutio difficilis H5 optionalis
- [Umami](https://umami.is) — analytica situs optionalis

## ⚖️ Licentia

Fons originalis Re Player sub [MIT License](LICENSE) praebetur. Dependentiae partium tertiarum suas proprias licentias retinent. `movi-player` 0.4.1 sub Apache License 2.0 et `playsvideo` 0.4.7 sub MIT licentiata sunt. Vide [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) antequam aedificationem distribuas.
