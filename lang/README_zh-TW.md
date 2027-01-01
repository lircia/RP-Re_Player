# 🎬 Re Player（RP）

**以連結為基礎，使用 Astro 與 Cloudflare Workers 建置的媒體庫。**

## 專案簡介

管理員將外部影片、音訊與圖片連結掛載在虛擬 `/root` 路徑下。訪客可瀏覽目錄樹，並在瀏覽器中播放媒體。本專案不會直接掛載儲存服務，也不需要專用伺服器。

## 快速開始

需要 Node.js 22 以上版本，以及 npm 或 pnpm。

```sh
npm install
npm run local
```

本機服務預設監聽於 `http://127.0.0.1:12067`；可用 `RP_HTTP_PORT` 更改連接埠。管理員預設密碼為 `masteradmin`，可用 `P` 修改，並從 `/admin` 登入。部署至 Cloudflare Workers 請執行 `npm run cf:deploy`。

## 功能與頁面

- 播放影片、音訊與圖片，並在 `/root` 下建立虛擬掛載。
- 使用 JASSUB/libass 顯示 ASS 字幕，支援同步 LRC 歌詞。
- 提供 45 種可選語言、五種佈景主題及訪客分析。
- `/` 是主播放器；`/<資料夾>/...` 直接開啟對應媒體或資料夾。
- 歌詞支援五軌 LRC：主歌詞、翻譯、羅馬音、其他語言一與其他語言二。檔案掛載已停用。
- `/Tree/...` 播放 `/root/tree` 內容；`/admin` 管理掛載與設定。
- `/table` 顯示訪客活動，需管理員密碼才能查看。
- 設定 `R302=1` 時可使用 `/302`；`/api/v1` 可遠端管理掛載。

## API

API 預設啟用；設定 `V1=false` 可停用。`API` 使用逗號分隔多個金鑰，例如 `aress,oprt`。若未設定或為空，請求會回應 HTTP 502。API 支援列出、查看、新增及刪除掛載記錄；刪除只移除記錄，不會刪除遠端檔案。請參閱 [API 說明](API_zh.md)。

## Cloudflare 與儲存

`wrangler.toml` 已設定名為 `D1` 的 D1 binding。若部署到其他帳戶，請建立 D1 資料庫，並設定名為 `KV` 的 KV namespace。預設 `DB=d1`；`DB=kv` 會以 KV 儲存掛載與訪客佈景主題。兩者皆不可用時會改用記憶體。掛載、重新導向、播放進度、訪客事件、設定與佈景主題的 D1 資料表會自動建立。

## 環境變數

`A`/`B`/`C` 控制開場媒體與播放時間。`N`/`PI`/`VA` 設定名稱、網站圖示與品牌；`P` 是管理員密碼。`V1`/`API` 控制 API，`R302` 控制重新導向，`T` 控制雲端服務商的重新導向行為。`VP`/`AP` 設定背景圖片，`VPS`/`APS` 設定不透明度。`WM` 調整 Movi 字幕大小，`PBN` 調整控制列的玻璃背景透明度。`DB`/`D1`/`KV` 選擇儲存方式；`US`/`UI`/`UH`/`UD` 設定 Umami。`RP_HTTP_PORT` 預設為 `12067`。完整接受值請見[英文 README](README.en.md)。

## 字幕與語言

ASS 字幕可使用公開的 HTTP(S) 網址。MKV 預設使用第一個內嵌 ASS 軌；啟用 **H5 difficult playback** 後，該影片會改用 Movi，並可選擇內嵌字幕軌。音訊支援同步 LRC；**Multilingual lyrics** 提供五個 LRC URL：主歌詞、翻譯、羅馬音及另外兩種語言。伺服器會代理字幕與歌詞請求，以避開一般瀏覽器的 CORS 限制。系統可依國家或瀏覽器語言選語；古語與 `lzh` 不會自動指派，須手動選擇。

## 目錄與授權

應用程式程式碼位於 `src/`，靜態檔案位於 `public/`，腳本位於 `scripts/`。Re Player 原始碼採 MIT 授權；相依套件各自保留其授權。請參閱[第三方聲明](../THIRD-PARTY-NOTICES.md)、[拉丁文 README](../README.md)、[英文](README.en.md)、[簡體中文](README.zh.md)與[日文](README.ja.md)。
