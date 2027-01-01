# 🎬 Re Player (RP)

**Pustaka media berbasis tautan yang dibuat dengan Astro dan Cloudflare Workers.**

## Tentang proyek

Administrator memasang tautan video, audio, dan gambar eksternal di bawah jalur virtual `/root`. Pengunjung menelusuri pohon folder dan memutar media di browser. Proyek ini tidak memasang penyedia penyimpanan secara langsung dan tidak memerlukan server khusus.

## Mulai cepat

Persyaratan: Node.js 22 atau lebih baru serta npm atau pnpm.

```sh
npm install
npm run local
```

Layanan lokal mendengarkan di `http://127.0.0.1:12067`; ubah port dengan `RP_HTTP_PORT`. Kata sandi administrator bawaan adalah `masteradmin`; ubah dengan `P`, lalu masuk melalui `/admin`. Untuk menerapkan ke Cloudflare Workers, jalankan `npm run cf:deploy`.

## Fitur dan rute

- Putar video, audio, dan gambar; buat mount virtual di bawah `/root`.
- Takarir ASS dengan JASSUB/libass dan lirik LRC tersinkron.
- 45 bahasa pilihan, lima tema, dan analitik pengunjung.
- `/` adalah pemutar utama; `/<folder>/...` langsung membuka media atau folder terkait.
- Lirik mendukung lima trek LRC: utama, terjemahan, romanisasi, dan dua bahasa lain. Pemasangan file tidak lagi didukung.
- `/Tree/...` memutar konten `/root/tree`; `/admin` mengelola mount dan pengaturan.
- `/table` menampilkan aktivitas pengunjung dan memerlukan kata sandi administrator.
- `/302` tersedia dengan `R302=1`; `/api/v1` mengelola mount dari jarak jauh.

## API

API aktif secara bawaan; `V1=false` menonaktifkannya. `API` berisi kunci yang dipisahkan koma, misalnya `aress,oprt`. Jika kosong atau tidak tersedia, permintaan menerima HTTP 502. API dapat mencantumkan, melihat, menambah, dan menghapus catatan mount. Penghapusan hanya menghapus catatan, bukan berkas jarak jauh. Baca [panduan API](API_id.md).

## Cloudflare dan penyimpanan

`wrangler.toml` memuat binding D1 bernama `D1`. Untuk akun lain, buat database D1 serta namespace KV bernama `KV`. `DB=d1` adalah bawaan; `DB=kv` memakai KV untuk mount dan tema pengunjung. Jika keduanya tidak tersedia, penyimpanan beralih ke memori. Tabel D1 untuk mount, pengalihan, progres pemutaran, peristiwa pengunjung, pengaturan, dan tema dibuat otomatis.

## Variabel lingkungan

`A`/`B`/`C` mengatur media pembuka dan durasinya. `N`/`PI`/`VA` mengatur nama, favicon, dan identitas; `P` adalah kata sandi administrator. `V1`/`API` mengatur API; `R302` mengatur pengalihan; `T` mengatur perilaku pengalihan penyedia cloud. `VP`/`AP` adalah gambar latar dan `VPS`/`APS` tingkat opasitasnya. `WM` mengubah ukuran takarir Movi; `PBN` mengubah transparansi bilah kontrol. `DB`/`D1`/`KV` memilih penyimpanan. `US`/`UI`/`UH`/`UD` mengonfigurasi Umami. `RP_HTTP_PORT` menggunakan `12067` secara bawaan. Lihat [README bahasa Inggris](README.en.md) untuk nilai terperinci.

## Takarir, lirik, dan bahasa

Masukkan URL HTTP(S) publik untuk berkas ASS. MKV menggunakan trek ASS tertanam pertama secara bawaan; **H5 difficult playback** mengalihkan video itu ke Movi dan memungkinkan pemilihan trek tertanam. Audio menerima LRC tersinkron; **Multilingual lyrics** menyediakan lima URL LRC: lirik utama, terjemahan, romanisasi, dan dua bahasa tambahan. Server mem-proxy permintaan takarir dan lirik untuk menghindari batasan CORS browser yang umum. Negara atau bahasa browser dapat memilih bahasa; bahasa historis dan `lzh` harus dipilih secara manual.

## Struktur dan lisensi

Kode aplikasi berada di `src/`, aset statis di `public/`, dan skrip di `scripts/`. Kode asli Re Player berlisensi MIT; dependensi memiliki lisensi masing-masing. Lihat [pemberitahuan pihak ketiga](../THIRD-PARTY-NOTICES.md), [README Latin](../README.md), [Inggris](README.en.md), [Tionghoa](README.zh.md), dan [Jepang](README.ja.md).
