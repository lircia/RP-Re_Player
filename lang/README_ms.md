# 🎬 Re Player (RP)

**Pustaka media berasaskan pautan yang dibina dengan Astro dan Cloudflare Workers.**

## Tentang projek

Pentadbir memasang pautan video, audio dan imej luaran di bawah laluan maya `/root`. Pelawat menyusuri pepohon folder dan memainkan media dalam pelayar. Projek ini tidak memasang penyedia storan secara langsung dan tidak memerlukan pelayan khusus.

## Mula pantas

Keperluan: Node.js 22 atau lebih baharu serta npm atau pnpm.

```sh
npm install
npm run local
```

Perkhidmatan tempatan mendengar pada `http://127.0.0.1:12067` secara lalai; ubah port dengan `RP_HTTP_PORT`. Kata laluan pentadbir lalai ialah `masteradmin`; ubah dengan `P` dan log masuk di `/admin`. Untuk menggunakan Cloudflare Workers, jalankan `npm run cf:deploy`.

## Ciri dan laluan

- Mainkan video, audio dan imej; cipta mount maya di bawah `/root`.
- Sari kata ASS melalui JASSUB/libass dan lirik LRC yang disegerakkan.
- 45 bahasa pilihan, lima tema dan analitik pelawat.
- `/` ialah pemain utama; `/<folder>/...` membuka media atau folder berkaitan terus.
- Lirik menyokong lima trek LRC: utama, terjemahan, perumian dan dua bahasa lain. Pemasangan fail tidak lagi disokong.
- `/Tree/...` memainkan kandungan `/root/tree`; `/admin` mengurus mount dan tetapan.
- `/table` memaparkan aktiviti pelawat dan memerlukan kata laluan pentadbir.
- `/302` tersedia apabila `R302=1`; `/api/v1` mengurus mount dari jauh.

## API

API diaktifkan secara lalai; `V1=false` mematikannya. `API` menerima kunci yang dipisahkan koma, seperti `aress,oprt`. Jika kosong atau tiada, permintaan memulangkan HTTP 502. API boleh menyenaraikan, melihat, menambah dan memadam rekod mount; pemadaman tidak memadam fail jauh. Rujuk [panduan API](API_ms.md).

## Cloudflare dan storan

`wrangler.toml` mengandungi binding D1 bernama `D1`. Untuk akaun lain, cipta pangkalan data D1 dan ruang nama KV bernama `KV`. `DB=d1` ialah tetapan lalai; `DB=kv` menggunakan KV untuk mount dan tema pelawat. Jika kedua-duanya tiada, storan memori digunakan. Jadual D1 bagi mount, lencongan, kemajuan main balik, peristiwa pelawat, tetapan dan tema dicipta secara automatik.

## Pemboleh ubah persekitaran

`A`/`B`/`C` mengawal media pengenalan dan tempohnya. `N`/`PI`/`VA` mengawal nama, favicon dan penjenamaan; `P` ialah kata laluan pentadbir. `V1`/`API` mengawal API, `R302` lencongan dan `T` tingkah laku lencongan penyedia awan. `VP`/`AP` ialah imej latar; `VPS`/`APS` kelegapannya. `WM` mengubah saiz sari kata Movi; `PBN` kelegapan bar kawalan. `DB`/`D1`/`KV` memilih storan; `US`/`UI`/`UH`/`UD` mengkonfigurasi Umami. `RP_HTTP_PORT` lalai kepada `12067`. Nilai tepat diterangkan dalam [README bahasa Inggeris](README.en.md).

## Sari kata dan bahasa

Berikan URL HTTP(S) awam untuk fail ASS. MKV menggunakan trek ASS terbenam pertama secara lalai; **H5 difficult playback** menukar video itu kepada Movi dan membolehkan pemilihan trek terbenam. Audio menerima LRC terselaras; **Multilingual lyrics** menyediakan lima URL LRC: lirik utama, terjemahan, perumian dan dua bahasa tambahan. Pelayan menjadi proksi bagi permintaan sari kata dan lirik untuk mengelakkan sekatan CORS biasa. Negara atau bahasa pelayar boleh memilih bahasa; bahasa sejarah dan `lzh` perlu dipilih secara manual.

## Struktur dan lesen

Kod aplikasi berada dalam `src/`, fail statik dalam `public/` dan skrip dalam `scripts/`. Kod asal Re Player berlesen MIT; kebergantungan mengekalkan lesen masing-masing. Lihat [notis pihak ketiga](../THIRD-PARTY-NOTICES.md), README [Latin](../README.md), [Inggeris](README.en.md), [Cina](README.zh.md) dan [Jepun](README.ja.md).
