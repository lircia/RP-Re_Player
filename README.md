# 🎬 Re Player Local

Local est ramus nucleus Re Player. Lusorem, bibliothecam instrumentorum, administrationem, pseudo-appositiones et vicarios retinet; paginas optionales, statisticam et res inutiles removet.

[简体中文](lang/README.zh.md) · [English](lang/README.en.md)

## 📝 Propositum

- `/Local` est pagina principalis; via `/` ad `/Local` redirigit.
- Solum themata `default`, `light` et `dark` manent.
- Paginae propriae 404, `/Re`, `/Loading`, `/302`, `/table` et `/tree/...` non praebentur. Viae ignotae responsum 404 ordinarium accipiunt.
- Statistica visitatorum, statistica exsecutionis, signa observationis et Umami remotae sunt.
- Administratio pseudo-appositionum in `/admin` manet; solum pagina lusoria `/tree/...` remota est.
- Repositorium fontes binarios et instrumenta testium non continet. Fontes subtitulorum in tempore exsecutionis remote petuntur.

## 🚀 Initium celer

### Requisita

- Node.js 24 LTS
- npm
- Cloudflare Workers et D1 ad dimissionem; KV optionalis

### Cursus localis

In Windows, preme `Local.cmd`. Manceps primum dependentias requisitas inspicit et, si desunt, solum dependentias productionis installat. Copia `.env.example` in `.env`, deinde preme `Local.cmd`.

Ad cursum manualem:

```bash
npm ci --omit=dev --no-audit --no-fund
npm run local
```

Ad inspectionem fontium aut plenam progressionem, primum dependentias evolutionis installa:

```bash
npm ci --include=dev --no-audit --no-fund
npm run dev
```

### Dimissio ad Cloudflare Workers

```bash
npm run cf:deploy
```

## ✨ Proprietates nuclei

- **Exsecutio multiformium**: vimea, sonus et imagines in uno lusore.
- **Pseudo-appositiones vinculorum**: instrumenta externa sub fixa via `/root` monstrantur.
- **Subtituli ASS**: per JASSUB/libass in navigatro redduntur, cum subtitulis inclusis et via Movi.
- **Fontes subtitulorum remoti**: GitHub Raw, duo specula et vicarius localis certant; Google Fonts subsidium est.
- **Lyrica LRC**: illustratio synchronica et versio bilinguis.
- **45 linguae**: detectio patriae et navigatri, cum electione manuali.
- **Vicarii instrumentorum**: vimea, subtituli, imagines, downloads et petitiones HTTP Range.
- **API directorii localis**: ad fasciculos locales in cursu locali legendos.
- **Administratio**: pseudo-appositiones, themata et optiones.
- **API remota**: `/api/v1` ad pseudo-appositiones administrandas.

## 🌐 Viae

| Via | Propositum |
| --- | --- |
| `/` | Ad `/Local` redirigit |
| `/Local` | Bibliotheca instrumentorum visitatoris |
| `/Local/Pash/...` | Viae instrumentorum pseudo-appositorum |
| `/admin` | Administratio; tessera administratoris necessaria |
| `/api/v1` | API remota pseudo-appositionum; vide [API.md](API.md) |
| Aliae viae ignotae | Responsum 404 ordinarium |

`/404`, `/Re`, `/Loading`, `/302`, `/table` et `/tree/...` iam non sunt paginae.

## 🎨 Themata

Solum tria themata manent:

- `default`
- `light`
- `dark`

Nomen vetus aut ignotum ad `default` redigitur.

## 🔤 Fontes subtitulorum

Fontes in `public/fonts` non servantur neque in aedificatione includuntur:

1. `public/subtitle-fonts.json` nomen fontis ad viam fontis converti.
2. GitHub Raw, specula `hello.rein.ccwu.cc` et `hello.reins.cyou`, atque `/api/public/font` eodem tempore petuntur; prima responsio valida accipitur.
3. Si fontis in indice GitHub deest, Google Fonts adhibetur.
4. Tempus, magnitudo et index URL limitantur.

Radix fontium GitHub:

```text
https://raw.githubusercontent.com/lircia/RP-Re_Player/main/public/fonts/
```

Specula forma `https://hello.rein.ccwu.cc/<URL GitHub Raw>` et
`https://hello.reins.cyou/<URL GitHub Raw>` utuntur. Unum speculum non praesto solum suam candidam opinionem removet.

## 🔌 Media et API

- `/api/v1` pseudo-appositiones enumerat, inspicit, addit et delet. Claves in `API` ponuntur; vide [API.md](API.md).
- Vicarii publici sicut `/api/public/sub`, `/api/public/cover` et `/api/public/download` manent.
- `/api/admin/local-folder` cursum localem ad directoria localia adiuvat.

## ☁️ Repositorium

Nomen nexus D1 debet esse `D1`. Nucleus has tabulas creat:

| Tabula | Propositum |
| --- | --- |
| `rp_pseudo_links` | Configuratio pseudo-appositionum |
| `rp_settings` | Optiones administratoris servatae |
| `rp_visitor_theme` | Thema visitatorum |

Cum `DB=kv` et nexus `KV` adsunt, pseudo-appositiones et thema KV uti possunt; alioquin D1 aut memoria interna adhibetur. Progressus exsecutionis in cookies navigatri manet et in D1 non scribitur.

## 🔧 Variabiles ambitus

| Variabilis | Propositum |
| --- | --- |
| `N` | Nomen situs; praedefinitum `Re-Player` |
| `VA` | Modus ostensionis notae in summo |
| `PI` | URL faviconis proprium |
| `P` | Tessera administratoris |
| `T` | Tractationem redirectorum nubis permittit/prohibet |
| `V1` | `/api/v1` permittit/prohibet |
| `API` | Claves API virgula separatae |
| `RP_HTTP_PORT` | Portus HTTP localis; praedefinitum `12067` |
| `VP` / `AP` | Imagines fundi visitatoris et administrationis |
| `VPS` / `APS` | Opacitas imaginum fundi; praedefinitum `100` |
| `WM` | Multiplicator subtitulorum Movi; praedefinitum `0.6` |
| `PBN` | Opacitas fundi regulae vimei; praedefinitum `0.12` |
| `DB` | Repositorium pseudo-appositionum et thematis: `d1` aut `kv` |
| `D1` | Nexus D1 |
| `KV` | Nexus KV optionalis |

In Cloudflare viae locales absolutae non valent. Utere URL HTTP(S) aut via relativa sub `public`.

## 📁 Structura directoriorum

```text
RP-Local
├── src/
│   ├── components/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   │   ├── Local/
│   │   ├── api/
│   │   ├── admin.astro
│   │   └── index.astro
│   ├── styles/
│   └── types/
├── public/
│   ├── poster.svg
│   ├── site-icon.png
│   └── subtitle-fonts.json
├── scripts/
├── .env.example
├── Local.cmd
├── astro.config.mjs
├── wrangler.toml
└── package.json
```

## ⚖️ Licentia

Fons originalis licentia MIT utitur. Dependentiae tertiae partes suas licentias retinent; vide [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
