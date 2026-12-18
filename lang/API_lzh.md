# 🎬 Re Player API（v1）· 文言

**`/api/v1` 者，遠治本網站虛掛之介面也。諸應皆報 JSON。**

## 啟閉與密鑰

| 變數 | 用法 |
| --- | --- |
| `V1` | `true`、空或未設，則 API 開；`false` 則閉，報 HTTP 404。 |
| `API` | 密鑰以逗點分之，如 `aress,oprt`。任一皆可用；空或未設則無密鑰，請皆報 HTTP 502。 |

每請擇一密鑰，置於其一標頭：

| 標頭 | 例 |
| --- | --- |
| `Authorization` | `Bearer aress` |
| `X-API-Key` | `aress` |

```sh
curl -H "Authorization: Bearer aress" \
  "https://your-site.example/api/v1/list"
```

無密鑰或密鑰不合，報 `401`；`V1=false` 報 `404`；`API` 無值報 `502`。

## 列掛載

`GET /api/v1/list` 唯返掛載之檔路，不返 URL 及他項資料，且隱 `/root` 之首。亦受 `POST`，以便不能行 `GET` 之客端。

```json
{
  "ok": true,
  "total": 2,
  "paths": ["/movies/movie.mp4", "/music/song.flac"]
}
```

路以字序排列，同一路不重出；同名之檔若居異目錄，各具異路。所返路可直接作 `view`、`delete` 之 `path`。`id`、`name` 亦可代之。

## 察一掛載

`GET /api/v1/view` 返一掛載之全錄。可用 `path`、`id`、`name` 識之：

```sh
curl -H "Authorization: Bearer aress" \
  "https://your-site.example/api/v1/view?path=/root/movies/movie.mp4"
```

亦可 `POST /api/v1/view`，以 JSON 交同等之值：

```json
{"path":"/root/movies/movie.mp4"}
```

應中之 `item` 含 `id`、`name`、`path`、`url`、`kind`、`createdAt`、`updatedAt` 及本站相對之 `mediaUrl`、`downloadUrl`。若設之，亦含 `description`、`poster`、`sub`、`h5Player`、`lrc`、`lrc2` 等。

## 刪掛載

`DELETE /api/v1/delete` 以 JSON 中之 `path`、`id` 或 `name` 識其錄：

```sh
curl -X DELETE -H "Authorization: Bearer aress" \
  -H "Content-Type: application/json" \
  --data '{"path":"/root/movies/movie.mp4"}' \
  "https://your-site.example/api/v1/delete"
```

亦受 `POST /api/v1/delete`。應以 `deleted` 返所除之錄。此事只除本站掛載記，不毀上游遠檔。

## 增掛載

`POST /api/v1/add` 造一掛載記。`folder` 與 `name` 合成公開路；`url` 為外部媒體之址。

| 欄 | 必須 | 義 |
| --- | --- | --- |
| `folder` | 否 | 置入之目錄，初為 `/root`。 |
| `name` | 是 | 媒庫所示檔名。 |
| `url` | 是 | 公開 HTTP(S) 媒體 URL。 |
| `kind` | 否 | `video`、`audio`、`image` 或 `file`，初為 `video`。 |
| `description` | 否 | `file` 掛載之 Markdown 說明。 |
| `poster` | 否 | 非 `file` 掛載之封面 URL。 |
| `sub` | 否 | 影片之 ASS 字幕 URL。 |
| `embeddedMulti` | 否 | 布林值；為影片啟用 H5 難播模式。 |
| `h5Player` | 否 | `playsvideo`、`movi` 或 `select`。 |
| `lrc` | 否 | 音訊之 LRC 歌詞 URL。 |
| `lrc2` | 否 | 音訊第二語之 LRC URL。 |

```json
{
  "folder": "/root/movies",
  "name": "movie.mp4",
  "url": "https://cdn.example.com/movie.mp4",
  "kind": "video",
  "poster": "https://cdn.example.com/movie.jpg",
  "sub": "https://cdn.example.com/movie.ass"
}
```

成則報 HTTP `201`，並以 `item` 返新錄，其形同 `view` 之應。若所成之路已存，則更新其舊掛載。

## 失敗應答

驗證及儲存之失敗皆以 JSON 報之：

```json
{"ok":false,"error":"name is required."}
```

| 狀態 | 義 |
| --- | --- |
| `201` | 掛載已成。 |
| `400` | 欄缺、值不合或路相衝。 |
| `401` | 密鑰缺或不合。 |
| `404` | API 已閉，或所求掛載未得。 |
| `500` | 儲存未成。 |
| `502` | `API` 未設密鑰。 |

## 相關文書

- [文言 README](README_lzh.md)
- [拉丁文 API](../API.md)
- [英文 API 詳本](API_en.md)
