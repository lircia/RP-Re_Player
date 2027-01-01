<p align="center">
  <img src="../public/site-icon.png" width="120" alt="Re Player logo" />
</p>

<div align="center">

# 🎬 Re Player API (v1)

**Re Player のリモートマウント管理 API**

[Latina](../API.md) · 日本語 · [简体中文](API_zh.md) · [English](API_en.md)

<details>
<summary>その他の言語</summary>

[Português](API_pt.md) · [Español](API_es.md) · [Ελληνικά](API_el.md) · [Русский](API_ru.md) · [한국어](API_ko.md) · [हिन्दी](API_hi.md) · [Tiếng Việt](API_vi.md) · [Українська](API_uk.md) · [Bahasa Indonesia](API_id.md) · [Bahasa Melayu](API_ms.md) · [Italiano](API_it.md) · [Deutsch](API_de.md) · [Nederlands](API_nl.md) · [Svenska](API_sv.md) · [Dansk](API_da.md) · [Čeština](API_cs.md) · [Français](API_fr.md) · [Polski](API_pl.md) · [فارسی](API_fa.md) · [עברית](API_he.md) · [مصرى](API_arz.md) · [Magyar](API_hu.md) · [Suomi](API_fi.md) · [Norsk](API_no.md) · [اردو](API_ur.md) · [বাংলা](API_bn.md) · [தமிழ்](API_ta.md) · [Oʻzbekcha](API_uz.md) · [Кыргызча](API_ky.md) · [Монгол](API_mn.md) · [ไทย](API_th.md) · [Türkçe](API_tr.md) · [Қазақша](API_kk.md) · [العربية](API_ar.md) · [संस्कृतम्](API_sa.md) · [Ἑλληνικὴ ἀρχαία](API_grc.md) · [Ænglisc](API_ang.md) · [Norrœnt mál](API_non.md) · [Esperanto](API_eo.md) · [繁體中文](API_zh-TW.md) · [文言文](API_lzh.md)
</details>

[![license](https://img.shields.io/badge/license-MIT-green)](../LICENSE)
[![Astro](https://img.shields.io/badge/Astro-7-orange)](https://astro.build)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-f38020?logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/)

</div>

---

## 📝 概要

`/api/v1` はメディアライブラリの疑似マウントを管理します。すべての応答は JSON です。API は既定で有効で、1 つ以上の API キーで保護されます。

| 変数 | 説明 |
| --- | --- |
| `V1` | `true`（既定）、空欄、または未設定で `/api/v1` を有効化します。`false` で無効化し、HTTP 404 を返します |
| `API` | カンマ区切りのキー（例: `aress,oprt`）。どちらのキーも使用できます。空欄または未設定の場合はキーが設定されていないものとし、すべての API リクエストは HTTP 502 を返します |

> [!NOTE]
> `add` はマウントレコードを作成し、`delete` はこのサイトのマウントレコードを削除します。どちらも上流 URL のファイルをアップロードまたは削除しません。

## 🔐 認証

設定済みのキーを次のいずれかのリクエストヘッダーで送信します。

| ヘッダー | 例 |
| --- | --- |
| `Authorization` | `Bearer aress` |
| `X-API-Key` | `aress` |

```bash
curl -H "Authorization: Bearer aress" \
  "https://your-site.example/api/v1/list"
```

| ステータス | 意味 |
| --- | --- |
| `401` | API キーがないか、設定済みのどのキーとも一致しません |
| `404` | `V1=false` のため API は無効です |
| `502` | `API` 変数が空欄または未設定のため、キーが設定されていません |

## 📋 マウント一覧

`GET /api/v1/list` はマウントされたファイルパスだけを返します。URL やその他のメタデータは含まれず、先頭の `/root` プレフィックスは省略されます。

`GET` を送信できないクライアントでは `POST /api/v1/list` も使用できます。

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

パスはパス順で返されます。各パスは 1 件のマウントに対応し、同じパスが重複することはありません。同名のファイルが別のフォルダーにある場合は異なるパスになります。先頭の `/root` プレフィックスは省略され、`/root/movies/movie.mp4` は `/movies/movie.mp4` として返されます。返されたパスはそのまま `path` として詳細取得・削除の各エンドポイントに渡せます。`id` と `name` も使用できます。

## 🔎 マウント詳細

`GET /api/v1/view` は 1 件のマウントの完全なレコードを返します。`path`、`id`、または `name` で指定します。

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

`POST /api/v1/view` では同じ値を JSON 本文で指定できます。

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

`description`、`poster`、`sub`、`h5Player`、`lrc`、`lrc2` などの任意フィールドは、設定されている場合だけ含まれます。`mediaUrl` と `downloadUrl` はサイトからの相対パスです。`mediaUrl` は通常動画またはプレーヤー自動選択を `/api/v2/video/...`、PlaysVideo を `/api/v3/video/...`、Movi を `/api/v5/video/...`、音声を `/api/v2/voice/...`、画像を `/api/re/pics/...` に振り分けます。

## 🗑️ マウント削除

`DELETE /api/v1/delete` はこのサイトのマウントレコードを削除します。JSON 本文で `path`、`id`、または `name` を指定します。

```bash
curl -X DELETE -H "Authorization: Bearer aress" \
  -H "Content-Type: application/json" \
  --data '{"path":"/root/movies/movie.mp4"}' \
  "https://your-site.example/api/v1/delete"
```

`POST /api/v1/delete` も使用できます。応答には削除されたレコードが含まれます。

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

上流のファイルは削除されません。

## ➕ マウント追加

`POST /api/v1/add` はマウントレコードを作成します。`folder` と `name` が公開パスを形成し、`url` は外部メディアのアドレスです。

| フィールド | 必須 | 型 | 説明 |
| --- | --- | --- | --- |
| `folder` | いいえ | string | 保存先フォルダー。既定値は `/root` |
| `name` | はい | string | メディアライブラリに表示するファイル名 |
| `url` | はい | string | 公開 HTTP(S) メディア URL |
| `kind` | いいえ | string | `video`、`audio`、`image`、`file` のいずれか。既定値は `video` |
| `description` | いいえ | string | `file` マウント用の Markdown 説明 |
| `poster` | いいえ | string | ファイル以外のマウントのポスター画像 URL |
| `sub` | いいえ | string | 動画マウントの ASS 字幕 URL |
| `embeddedMulti` | いいえ | boolean | 動画で H5 再生困難モードを有効化 |
| `h5Player` | いいえ | string | `playsvideo`、`movi`、`select` のいずれか |
| `lrc` | いいえ | string | 音声マウントの LRC 歌詞 URL |
| `lrc2` | いいえ | string | 音声マウントの第二言語 LRC URL |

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

成功すると HTTP `201` を返し、応答の項目は詳細取得と同じ形式です。生成されたパスが既に存在する場合は、既存のマウントを更新します。

## 🧾 エラー

検証エラーとストレージエラーは次の JSON オブジェクトで返されます。

```json
{
  "ok": false,
  "error": "name is required."
}
```

| ステータス | 意味 |
| --- | --- |
| `201` | マウントを作成しました |
| `400` | 必須フィールドの欠落、無効な値、またはパスの競合 |
| `401` | API キーがないか無効です |
| `404` | API が無効、または指定した項目が存在しません |
| `500` | ストレージへの書き込みに失敗しました |
| `502` | `API` 変数にキーが設定されていません |

## 🔗 関連ドキュメント

- [英語 README](README.en.md)
- [簡体字中国語 README](README.zh.md)
- [日本語 README](README.ja.md)
- [ラテン語 README](../README.md)
