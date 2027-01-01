<p align="center">
  <img src="public/site-icon.png" width="120" alt="Re Player logo" />
</p>

<div align="center">

# 🎬 Re Player API (v1)

**API administrationis appositionum remotarum pro Re Player**

Latina · [日本語](lang/API_jp.md) · [简体中文](lang/API_zh.md) · [English](lang/API_en.md)

<details>
<summary>Plures linguae</summary>

[Português](lang/API_pt.md) · [Español](lang/API_es.md) · [Ελληνικά](lang/API_el.md) · [Русский](lang/API_ru.md) · [한국어](lang/API_ko.md) · [हिन्दी](lang/API_hi.md) · [Tiếng Việt](lang/API_vi.md) · [Українська](lang/API_uk.md) · [Bahasa Indonesia](lang/API_id.md) · [Bahasa Melayu](lang/API_ms.md) · [Italiano](lang/API_it.md) · [Deutsch](lang/API_de.md) · [Nederlands](lang/API_nl.md) · [Svenska](lang/API_sv.md) · [Dansk](lang/API_da.md) · [Čeština](lang/API_cs.md) · [Français](lang/API_fr.md) · [Polski](lang/API_pl.md) · [فارسی](lang/API_fa.md) · [עברית](lang/API_he.md) · [مصرى](lang/API_arz.md) · [Magyar](lang/API_hu.md) · [Suomi](lang/API_fi.md) · [Norsk](lang/API_no.md) · [اردو](lang/API_ur.md) · [বাংলা](lang/API_bn.md) · [தமிழ்](lang/API_ta.md) · [Oʻzbekcha](lang/API_uz.md) · [Кыргызча](lang/API_ky.md) · [Монгол](lang/API_mn.md) · [ไทย](lang/API_th.md) · [Türkçe](lang/API_tr.md) · [Қазақша](lang/API_kk.md) · [العربية](lang/API_ar.md) · [संस्कृतम्](lang/API_sa.md) · [Ἑλληνικὴ ἀρχαία](lang/API_grc.md) · [Ænglisc](lang/API_ang.md) · [Norrœnt mál](lang/API_non.md) · [Esperanto](lang/API_eo.md) · [繁體中文](lang/API_zh-TW.md) · [文言文](lang/API_lzh.md)
</details>

[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Astro](https://img.shields.io/badge/Astro-7-orange)](https://astro.build)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-f38020?logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/)

</div>

---

## 📝 De API

`/api/v1` pseudo-appositiones in bibliotheca instrumentorum administrat. Responsa omnia JSON sunt. API ex more activa est et una aut pluribus clavibus API tuta.

| Variabilis | Descriptio |
| --- | --- |
| `V1` | `true` (praedefinitum), vacuum aut absens `/api/v1` permittit; `false` id prohibet et HTTP 404 reddit |
| `API` | Claves virgula separatae, exempli gratia `aress,oprt`; utraque clavis accipitur. Vacuum aut absens significat nullam clavem configuratam esse, et omnis petitio API HTTP 502 reddit |

> [!NOTE]
> `add` recordum appositionis creat et `delete` recordum appositionis huius situs tollit. Neutra operatio fasciculum ad URL superiorem onerat aut delet.

## 🔐 Authenticatio

Clavem configuratam in alterutro capite petitionis mitte:

| Caput | Exemplum |
| --- | --- |
| `Authorization` | `Bearer aress` |
| `X-API-Key` | `aress` |

```bash
curl -H "Authorization: Bearer aress" \
  "https://your-site.example/api/v1/list"
```

| Status | Significatio |
| --- | --- |
| `401` | Clavis API deest aut nulli clavi configuratae congruit |
| `404` | `V1=false`; API prohibita est |
| `502` | Variabilis `API` vacua aut absens est, ergo nulla clavis configurata est |

## 📋 Appositiones enumerare

`GET /api/v1/list` solum vias fasciculorum appositorum reddit. URL et alia metadata non includuntur, et praefixum `/root` omittitur.

`POST /api/v1/list` etiam accipitur pro clientibus qui petitiones `GET` mittere non possunt.

```bash
curl -H "Authorization: Bearer aress" \
  "https://your-site.example/api/v1/list"
```

```json
{
  "ok": true,
  "total": 3,
  "paths": [
    "/cover.jpg",
    "/movies/movie.mp4",
    "/music/song.flac"
  ]
}
```

Viae ordine viarum redeunt. Quaeque via unum appositionem designat, et eadem via non repetitur; fasciculi eodem nomine in diversis directoris diversas vias habent. Praefixum `/root` omittitur, ita `/root/movies/movie.mp4` ut `/movies/movie.mp4` redditur. Via reddita directe ut `path` punctis terminalibus inspectionis et deletionis tradi potest; `id` et `name` etiam accipiuntur.

## 🔎 Appositionem inspicere

`GET /api/v1/view` plenum recordum unius appositionis reddit. Eam `path`, `id` aut `name` designa:

```bash
curl -H "Authorization: Bearer aress" \
  "https://your-site.example/api/v1/view?path=/root/movies/movie.mp4"
```

```bash
curl -H "Authorization: Bearer aress" \
  "https://your-site.example/api/v1/view?id=2f4a7c9e-1a2b-4c3d-8e9f-0123456789ab"
```

```bash
curl -H "Authorization: Bearer aress" \
  "https://your-site.example/api/v1/view?name=movie.mp4"
```

`POST /api/v1/view` eadem valores in corpore JSON accipit:

```bash
curl -X POST -H "Authorization: Bearer aress" \
  -H "Content-Type: application/json" \
  --data '{"path":"/root/movies/movie.mp4"}' \
  "https://your-site.example/api/v1/view"
```

```json
{
  "ok": true,
  "item": {
    "id": "2f4a7c9e-1a2b-4c3d-8e9f-0123456789ab",
    "name": "movie.mp4",
    "path": "/root/movies/movie.mp4",
    "url": "https://cdn.example.com/movie.mp4",
    "kind": "video",
    "poster": "https://cdn.example.com/movie.jpg",
    "sub": "https://cdn.example.com/movie.ass",
    "embeddedMulti": false,
    "createdAt": "2026-12-07T10:00:00.000Z",
    "updatedAt": "2026-12-07T10:00:00.000Z",
    "mediaUrl": "/api/v2/video/movies/movie.mp4",
    "downloadUrl": "/api/public/download/movies/movie.mp4"
  }
}
```

Campi optionales ut `description`, `poster`, `sub`, `h5Player`, `lrc` et `lrc2` solum adsunt cum configurantur. `mediaUrl` et `downloadUrl` sunt viae relativae situs. `mediaUrl` video ordinarium vel self-select ad `/api/v2/video/...`, PlaysVideo ad `/api/v3/video/...`, Movi ad `/api/v5/video/...`, sonum ad `/api/v2/voice/...` et imaginem ad `/api/re/pics/...` dirigit.

## 🗑️ Appositionem delere

`DELETE /api/v1/delete` recordum appositionis huius situs tollit. Id `path`, `id` aut `name` in corpore JSON designa:

```bash
curl -X DELETE -H "Authorization: Bearer aress" \
  -H "Content-Type: application/json" \
  --data '{"path":"/root/movies/movie.mp4"}' \
  "https://your-site.example/api/v1/delete"
```

`POST /api/v1/delete` etiam accipitur. Responsum recordum sublatum continet:

```json
{
  "ok": true,
  "deleted": {
    "id": "2f4a7c9e-1a2b-4c3d-8e9f-0123456789ab",
    "name": "movie.mp4",
    "path": "/root/movies/movie.mp4",
    "url": "https://cdn.example.com/movie.mp4",
    "kind": "video",
    "createdAt": "2026-12-07T10:00:00.000Z",
    "updatedAt": "2026-12-07T10:00:00.000Z",
    "mediaUrl": "/api/v2/video/movies/movie.mp4",
    "downloadUrl": "/api/public/download/movies/movie.mp4"
  }
}
```

Fasciculus superior non deletur.

## ➕ Appositionem addere

`POST /api/v1/add` recordum appositionis creat. `folder` et `name` viam publicam formant; `url` est address instrumenti externi.

| Campus | Necessarius | Typus | Descriptio |
| --- | --- | --- | --- |
| `folder` | Non | string | Directorium destinatum; praedefinitum `/root` |
| `name` | Ita | string | Nomen fasciculi in bibliotheca ostensum |
| `url` | Ita | string | URL instrumenti HTTP(S) publicus |
| `kind` | Non | string | `video`, `audio`, `image` aut `file`; praedefinitum `video` |
| `description` | Non | string | Descriptio Markdown pro appositionibus `file` |
| `poster` | Non | string | URL imaginis posticae pro appositionibus non fasciculi |
| `sub` | Non | string | URL subtitulorum ASS pro appositionibus vimei |
| `embeddedMulti` | Non | boolean | Exsecutionem difficilem H5 pro vimeo permittit |
| `h5Player` | Non | string | `playsvideo`, `movi` aut `select` |
| `lrc` | Non | string | URL lyricorum LRC pro appositionibus soni |
| `lrc2` | Non | string | URL LRC linguae secundae pro appositionibus soni |

```bash
curl -X POST -H "Authorization: Bearer aress" \
  -H "Content-Type: application/json" \
  --data '{
    "folder": "/root/movies",
    "name": "movie.mp4",
    "url": "https://cdn.example.com/movie.mp4",
    "kind": "video",
    "poster": "https://cdn.example.com/movie.jpg",
    "sub": "https://cdn.example.com/movie.ass"
  }' \
  "https://your-site.example/api/v1/add"
```

Petitio felix HTTP `201` reddit cum item creato in eadem forma ac responsum inspectionis. Si via resultans iam existit, appositio exsistens renovatur.

## 🧾 Errores

Errores validationis et reponendi hoc obiecto JSON utuntur:

```json
{
  "ok": false,
  "error": "name is required."
}
```

| Status | Significatio |
| --- | --- |
| `201` | Appositio creata est |
| `400` | Campi desunt aut invalidi sunt, aut via conflictum habet |
| `401` | Clavis API deest aut invalida est |
| `404` | API prohibita est, aut item petitum non inventum est |
| `500` | Scriptura reponendi defecit |
| `502` | Nulla clavis API in variabili `API` configurata est |

## 🔗 Documenta conexa

- [README Anglicum](lang/README.en.md)
- [README Sinicum](lang/README.zh.md)
- [README Iaponicum](lang/README.ja.md)
- [README Latinum](README.md)
