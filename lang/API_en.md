<p align="center">
  <img src="../public/site-icon.png" width="120" alt="Re Player logo" />
</p>

<div align="center">

# 🎬 Re Player API (v1)

**Remote mount management API for Re Player**

[Latina](../API.md) · [日本語](API_jp.md) · [简体中文](API_zh.md) · English

<details>
<summary>More languages</summary>

[Português](API_pt.md) · [Español](API_es.md) · [Ελληνικά](API_el.md) · [Русский](API_ru.md) · [한국어](API_ko.md) · [हिन्दी](API_hi.md) · [Tiếng Việt](API_vi.md) · [Українська](API_uk.md) · [Bahasa Indonesia](API_id.md) · [Bahasa Melayu](API_ms.md) · [Italiano](API_it.md) · [Deutsch](API_de.md) · [Nederlands](API_nl.md) · [Svenska](API_sv.md) · [Dansk](API_da.md) · [Čeština](API_cs.md) · [Français](API_fr.md) · [Polski](API_pl.md) · [فارسی](API_fa.md) · [עברית](API_he.md) · [مصرى](API_arz.md) · [Magyar](API_hu.md) · [Suomi](API_fi.md) · [Norsk](API_no.md) · [اردو](API_ur.md) · [বাংলা](API_bn.md) · [தமிழ்](API_ta.md) · [Oʻzbekcha](API_uz.md) · [Кыргызча](API_ky.md) · [Монгол](API_mn.md) · [ไทย](API_th.md) · [Türkçe](API_tr.md) · [Қазақша](API_kk.md) · [العربية](API_ar.md) · [संस्कृतम्](API_sa.md) · [Ἑλληνικὴ ἀρχαία](API_grc.md) · [Ænglisc](API_ang.md) · [Norrœnt mál](API_non.md) · [Esperanto](API_eo.md) · [繁體中文](API_zh-TW.md) · [文言文](API_lzh.md)
</details>

[![license](https://img.shields.io/badge/license-MIT-green)](../LICENSE)
[![Astro](https://img.shields.io/badge/Astro-7-orange)](https://astro.build)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-f38020?logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/)

</div>

---

## 📝 Overview

The `/api/v1` API manages the pseudo mounts shown in the media library. All responses are JSON. The API is enabled by default and is protected by one or more API keys.

| Variable | Description |
| --- | --- |
| `V1` | `true` (default), empty, or missing enables `/api/v1`; `false` disables it and returns HTTP 404 |
| `API` | Comma-separated keys, for example `aress,oprt`; either key is accepted. Empty or missing means no key is configured, and every API request returns HTTP 502 |

> [!NOTE]
> `add` creates a mount record and `delete` removes a mount record from this site. Neither operation uploads or deletes the file at the upstream URL.

## 🔐 Authentication

Send one configured key in either request header:

| Header | Example |
| --- | --- |
| `Authorization` | `Bearer aress` |
| `X-API-Key` | `aress` |

```bash
curl -H "Authorization: Bearer aress" \
  "https://your-site.example/api/v1/list"
```

| Status | Meaning |
| --- | --- |
| `401` | The API key is missing or does not match any configured key |
| `404` | `V1=false`; the API is disabled |
| `502` | The `API` variable is empty or missing, so no key is configured |

## 📋 List mounts

`GET /api/v1/list` returns only the mounted file paths. URLs and other metadata are not included, and the leading `/root` prefix is omitted.

`POST /api/v1/list` is also accepted for clients that cannot send `GET` requests.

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

Paths are returned in path order. Each path identifies one mount and is not repeated; files with the same name in different folders have different paths. The leading `/root` prefix is omitted, so `/root/movies/movie.mp4` is returned as `/movies/movie.mp4`. A returned path can be passed directly as `path` to the view and delete endpoints; `id` and `name` are also accepted.

## 🔎 View a mount

`GET /api/v1/view` returns the full record of one mount. Identify it with `path`, `id`, or `name`:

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

`POST /api/v1/view` accepts the same values in a JSON body:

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

Optional fields such as `description`, `poster`, `sub`, `h5Player`, `lrc`, and `lrc2` are present only when configured. `mediaUrl` and `downloadUrl` are site-relative paths. `mediaUrl` routes ordinary or self-select video to `/api/v2/video/...`, PlaysVideo to `/api/v3/video/...`, Movi to `/api/v5/video/...`, audio to `/api/v2/voice/...`, and images to `/api/re/pics/...`.

## 🗑️ Delete a mount

`DELETE /api/v1/delete` removes a mount record from this site. Identify it with `path`, `id`, or `name` in the JSON body:

```bash
curl -X DELETE -H "Authorization: Bearer aress" \
  -H "Content-Type: application/json" \
  --data '{"path":"/root/movies/movie.mp4"}' \
  "https://your-site.example/api/v1/delete"
```

`POST /api/v1/delete` is also accepted. The response contains the record that was removed:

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

The upstream file is not deleted.

## ➕ Add a mount

`POST /api/v1/add` creates a mount record. `folder` and `name` form the public path; `url` is the external media address.

| Field | Required | Type | Description |
| --- | --- | --- | --- |
| `folder` | No | string | Destination folder; defaults to `/root` |
| `name` | Yes | string | Filename displayed in the media library |
| `url` | Yes | string | Public HTTP(S) media URL |
| `kind` | No | string | `video`, `audio`, `image`, or `file`; defaults to `video` |
| `description` | No | string | Markdown description for `file` mounts |
| `poster` | No | string | Poster image URL for non-file mounts |
| `sub` | No | string | ASS subtitle URL for video mounts |
| `embeddedMulti` | No | boolean | Enable H5-difficult playback for a video |
| `h5Player` | No | string | `playsvideo`, `movi`, or `select` |
| `lrc` | No | string | LRC lyrics URL for audio mounts |
| `lrc2` | No | string | Second-language LRC URL for audio mounts |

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

A successful request returns HTTP `201` with the created item in the same shape as the view response. If the resulting path already exists, the existing mount is updated.

## 🧾 Errors

Validation and storage errors use a JSON object:

```json
{
  "ok": false,
  "error": "name is required."
}
```

| Status | Meaning |
| --- | --- |
| `201` | Mount created |
| `400` | Missing or invalid fields, or a path conflict |
| `401` | Missing or invalid API key |
| `404` | API disabled, or the requested item was not found |
| `500` | The storage write failed |
| `502` | No API key is configured in the `API` variable |

## 🔗 Related documentation

- [English README](README.en.md)
- [Simplified Chinese README](README.zh.md)
- [Japanese README](README.ja.md)
- [Latin README](../README.md)
