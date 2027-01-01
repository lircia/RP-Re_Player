# 🎬 Re Player（RP）

**以鏈結為媒，Astro、Cloudflare Workers 共成此媒庫。**

## 此為何物

主者以外部影片、聲音、圖像之址，繫於虛擬 `/root` 之下。客者循目錄而覽，於瀏覽器中觀聽。此物不直掛儲存之服務，亦無須別置主機。

## 速啟

須 Node.js 二十二版以上，並備 npm 或 pnpm。

```sh
npm install
npm run local
```

本地服務默聽於 `http://127.0.0.1:12067`，可用 `RP_HTTP_PORT` 易其埠。管理者初設之密語為 `masteradmin`，以 `P` 更之。往 `/admin` 登入。欲布於 Cloudflare Workers，則行 `npm run cf:deploy`。

## 所具之能

- 影片、聲音、圖像皆可播；外鏈可虛繫於 `/root`。
- ASS 字幕由 JASSUB/libass 顯之；LRC 歌詞隨時而行。
- 可擇之語有四十五，介面之式有五；又有訪客之行跡可察。
- `/` 為主播器；`/<目錄>/...` 可直啟對應媒體或目錄。
- 歌設 LRC 五路：主歌、翻譯、羅馬、又一、又二；文書掛載已罷。
- `/Tree/...` 播 `/root/tree` 中之物；`/admin` 治掛載與諸設定。
- `/table` 示訪客之行，須管理密語方入。
- 設 `R302=1` 則 `/302` 可用；`/api/v1` 可遠治掛載。

## API

API 初設為開。`V1=false` 則閉之。`API` 以逗點分列諸密鑰，如 `aress,oprt`。其空或未設，請則報 HTTP 502。API 可列掛載、察其詳、增之、刪其記。刪記不毀遠處之檔。詳見 [API 要略](API_lzh.md)。

## 雲端、儲存與設定

`wrangler.toml` 內有名曰 `D1` 之資料庫綁定。易帳戶者，須自建 D1，並設名曰 `KV` 之 KV 空間。`DB=d1` 為初值；`DB=kv` 則以 KV 存掛載與訪客之式。二者俱無，乃暫存於記憶。D1 之表自建，以存掛載、轉址、播放進度、訪客事件、設定與介面之式。

`A`、`B`、`C` 司引介之媒及其時；`N`、`PI`、`VA` 司名號、圖標、訪客標識；`P` 為管理密語。`V1`、`API` 司 API，`R302` 司轉址，`T` 司雲端業者之轉址行為。`VP`、`AP` 為訪客與管理頁之背景，`VPS`、`APS` 為其濃淡。`WM` 易 Movi 字幕之大小，`PBN` 易控制欄之透度。`DB`、`D1`、`KV` 司儲存；`US`、`UI`、`UH`、`UD` 司 Umami 統計。`RP_HTTP_PORT` 初為 `12067`。諸值之細目見 [英文全書](README.en.md)。

## 字幕、歌辭與語

ASS 可用公開 HTTP(S) 之址。MKV 初取其內第一 ASS 軌；啟 **H5 difficult playback**，則此片改由 Movi 播，且可擇內嵌諸軌。聲音可配 LRC；啟 **Multilingual lyrics**，則備五 LRC 路：主辭、譯辭、羅馬辭及他語二路。字幕與歌辭之請由服務轉送，以避瀏覽器常見之 CORS 所限。國別或瀏覽器語可代擇；古語與 `lzh` 不自動分派，須由人手擇之。所擇之語存於本地與 `rp_l` cookie；各媒進度存於 `rp_p_*` cookies。

## 目錄、授權與參閱

程式在 `src/`，靜態資源在 `public/`，腳本在 `scripts/`。Re Player 原碼依 MIT 授權；諸依賴各守其授權。參閱[第三方告示](../THIRD-PARTY-NOTICES.md)、[拉丁文 README](../README.md)、[英文](README.en.md)、[中文](README.zh.md)、[日文](README.ja.md)。
