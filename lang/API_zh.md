<p align="center">
  <img src="../public/site-icon.png" width="120" alt="Re Player logo" />
</p>

<div align="center">

# 🎬 Re Player API (v1)

**Re Player 远程挂载管理 API**

[Latina](../API.md) · [日本語](API_jp.md) · 简体中文 · [English](API_en.md)

<details>
<summary>更多语言</summary>

[Português](API_pt.md) · [Español](API_es.md) · [Ελληνικά](API_el.md) · [Русский](API_ru.md) · [한국어](API_ko.md) · [हिन्दी](API_hi.md) · [Tiếng Việt](API_vi.md) · [Українська](API_uk.md) · [Bahasa Indonesia](API_id.md) · [Bahasa Melayu](API_ms.md) · [Italiano](API_it.md) · [Deutsch](API_de.md) · [Nederlands](API_nl.md) · [Svenska](API_sv.md) · [Dansk](API_da.md) · [Čeština](API_cs.md) · [Français](API_fr.md) · [Polski](API_pl.md) · [فارسی](API_fa.md) · [עברית](API_he.md) · [مصرى](API_arz.md) · [Magyar](API_hu.md) · [Suomi](API_fi.md) · [Norsk](API_no.md) · [اردو](API_ur.md) · [বাংলা](API_bn.md) · [தமிழ்](API_ta.md) · [Oʻzbekcha](API_uz.md) · [Кыргызча](API_ky.md) · [Монгол](API_mn.md) · [ไทย](API_th.md) · [Türkçe](API_tr.md) · [Қазақша](API_kk.md) · [العربية](API_ar.md) · [संस्कृतम्](API_sa.md) · [Ἑλληνικὴ ἀρχαία](API_grc.md) · [Ænglisc](API_ang.md) · [Norrœnt mál](API_non.md) · [Esperanto](API_eo.md) · [繁體中文](API_zh-TW.md) · [文言文](API_lzh.md)
</details>

[![license](https://img.shields.io/badge/license-MIT-green)](../LICENSE)
[![Astro](https://img.shields.io/badge/Astro-7-orange)](https://astro.build)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-f38020?logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/)

</div>

---

## 📝 概述

`/api/v1` 用于管理媒体库中的伪挂载。所有响应均为 JSON。接口默认开启，并由一个或多个 API 密钥保护。

| 变量 | 说明 |
| --- | --- |
| `V1` | `true`（默认）、空值或未设置时开启 `/api/v1`；`false` 时关闭并返回 HTTP 404 |
| `API` | 以逗号分隔的密钥，例如 `aress,oprt`；任一密钥均可使用。为空或未设置时表示未设定密钥，所有 API 请求返回 HTTP 502 |

> [!NOTE]
> `add` 创建挂载记录，`delete` 删除本站的挂载记录。二者都不会上传或删除上游 URL 对应的文件。

## 🔐 鉴权

在以下任一请求头中发送一个已配置的密钥：

| 请求头 | 示例 |
| --- | --- |
| `Authorization` | `Bearer aress` |
| `X-API-Key` | `aress` |

```bash
curl -H "Authorization: Bearer aress" \
  "https://your-site.example/api/v1/list"
```

| 状态码 | 含义 |
| --- | --- |
| `401` | 未提供 API 密钥，或密钥与任何已配置的密钥都不匹配 |
| `404` | `V1=false`，API 已关闭 |
| `502` | `API` 变量为空或未设置，因此未配置任何密钥 |

## 📋 列出挂载

`GET /api/v1/list` 只返回已挂载的文件路径，不包含 URL 或其他元数据，并省略开头的 `/root` 前缀。

无法发送 `GET` 请求的客户端也可以使用 `POST /api/v1/list`。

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

路径按顺序返回。每条路径对应一个挂载，不会重复；同名文件位于不同目录时会得到不同路径。返回时会省略 `/root` 前缀，例如 `/root/movies/movie.mp4` 返回为 `/movies/movie.mp4`。返回的路径可直接作为 `path` 传给查看与删除接口；同时也支持 `id` 和 `name`。

## 🔎 查看挂载

`GET /api/v1/view` 返回单条挂载的完整记录。可使用 `path`、`id` 或 `name` 指定：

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

`POST /api/v1/view` 可以在 JSON 请求体中使用同样的值：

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

`description`、`poster`、`sub`、`h5Player`、`lrc`、`lrc2` 等可选字段仅在配置后出现。`mediaUrl` 与 `downloadUrl` 是站点相对路径。`mediaUrl` 会将普通视频或自择视频指向 `/api/v2/video/...`，PlaysVideo 指向 `/api/v3/video/...`，Movi 指向 `/api/v5/video/...`，音频指向 `/api/v2/voice/...`，图片指向 `/api/re/pics/...`。

## 🗑️ 删除挂载

`DELETE /api/v1/delete` 删除本站的挂载记录。在 JSON 请求体中使用 `path`、`id` 或 `name` 指定：

```bash
curl -X DELETE -H "Authorization: Bearer aress" \
  -H "Content-Type: application/json" \
  --data '{"path":"/root/movies/movie.mp4"}' \
  "https://your-site.example/api/v1/delete"
```

也可以使用 `POST /api/v1/delete`。响应包含被删除的记录：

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

上游文件不会被删除。

## ➕ 添加挂载

`POST /api/v1/add` 创建挂载记录。`folder` 与 `name` 组成公开路径，`url` 是外部媒体地址。

| 字段 | 必填 | 类型 | 说明 |
| --- | --- | --- | --- |
| `folder` | 否 | string | 目标目录，默认 `/root` |
| `name` | 是 | string | 媒体库中显示的文件名 |
| `url` | 是 | string | 公开的 HTTP(S) 媒体 URL |
| `kind` | 否 | string | `video`、`audio`、`image` 或 `file`，默认 `video` |
| `description` | 否 | string | `file` 挂载的 Markdown 说明 |
| `poster` | 否 | string | 非文件挂载的封面图片 URL |
| `sub` | 否 | string | 视频挂载的 ASS 字幕 URL |
| `embeddedMulti` | 否 | boolean | 为视频启用 H5 难以播放模式 |
| `h5Player` | 否 | string | `playsvideo`、`movi` 或 `select` |
| `lrc` | 否 | string | 音频挂载的 LRC 歌词 URL |
| `lrc2` | 否 | string | 音频挂载的第二语言 LRC URL |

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

成功时返回 HTTP `201`，响应中的项目结构与查看接口相同。如果生成的路径已存在，则更新现有挂载。

## 🧾 错误

校验和存储错误使用以下 JSON 对象：

```json
{
  "ok": false,
  "error": "name is required."
}
```

| 状态码 | 含义 |
| --- | --- |
| `201` | 挂载已创建 |
| `400` | 字段缺失或无效，或路径冲突 |
| `401` | API 密钥缺失或无效 |
| `404` | API 已关闭，或请求的项目不存在 |
| `500` | 存储写入失败 |
| `502` | `API` 变量中未配置任何密钥 |

## 🔗 相关文档

- [英文 README](README.en.md)
- [简体中文 README](README.zh.md)
- [日文 README](README.ja.md)
- [拉丁语 README](../README.md)
