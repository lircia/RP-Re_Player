# 🎬 Re Player (RP)

**Astro va Cloudflare Workers asosida yaratilgan havolali media kutubxonasi.**

## Loyiha haqida

Administrator tashqi video, audio va rasm havolalarini virtual `/root` yo‘li ostiga ulaydi. Tashrifchilar katalog daraxtini ko‘rib, mediani brauzerda ijro etadi. Saqlash provayderi bevosita ulanmaydi va alohida server kerak emas.

## Tez boshlash

Node.js 22 yoki yangiroq versiya hamda npm yoki pnpm talab qilinadi.

```sh
npm install
npm run local
```

Mahalliy xizmat odatda `http://127.0.0.1:12067` manzilida tinglaydi; portni `RP_HTTP_PORT` bilan o‘zgartiring. Administratorning standart paroli `masteradmin`; uni `P` bilan almashtirib, `/admin` sahifasiga kiring. Cloudflare Workers’ga joylash uchun `npm run cf:deploy` buyrug‘ini bajaring.

## Imkoniyatlar va yo‘llar

- Video, audio va rasmlarni ijro etish; `/root` ostida virtual mountlar.
- JASSUB/libass orqali ASS subtitrlari va sinxron LRC qo‘shiqlari.
- Tanlash uchun 45 til, besh mavzu va tashrifchilar tahlili.
- `/` asosiy pleyer; `/<jild>/...` tegishli media yoki jildni bevosita ochadi.
- Qo‘shiq matni besh LRC trekini qo‘llaydi: asosiy, tarjima, romanizatsiya va yana ikki til. Fayl ulash endi qo‘llanmaydi.
- `/Tree/...` `/root/tree` tarkibini ijro etadi; `/admin` mount va sozlamalarni boshqaradi.
- `/table` tashrifchi faolligini ko‘rsatadi va administrator parolini talab qiladi.
- `R302=1` bo‘lsa `/302` mavjud; `/api/v1` mountlarni masofadan boshqaradi.

## API

API sukut bo‘yicha yoqilgan; `V1=false` uni o‘chiradi. `API` vergul bilan ajratilgan kalitlarni qabul qiladi, masalan `aress,oprt`. Qiymat bo‘sh yoki yo‘q bo‘lsa, so‘rov HTTP 502 qaytaradi. API mount yozuvlarini ro‘yxatlash, ko‘rish, qo‘shish va o‘chirishni qo‘llaydi; o‘chirish uzoqdagi faylni o‘chirmaydi. [API qo‘llanmasi](API_uz.md) bilan tanishing.

## Cloudflare va saqlash

`wrangler.toml` faylida `D1` nomli D1 binding bor. Boshqa hisob uchun D1 bazasini yarating va `KV` nomli KV namespace’ni sozlang. `DB=d1` standart; `DB=kv` mountlar va tashrifchi mavzusi uchun KV’dan foydalanadi. Ikkalasi ham mavjud bo‘lmasa, xotira ombori ishlatiladi. Mount, yo‘naltirish, ijro holati, tashrifchi hodisalari, sozlamalar va mavzu uchun D1 jadvallari avtomatik yaratiladi.

## Muhit o‘zgaruvchilari

`A`/`B`/`C` kirish mediasini va davomiyligini boshqaradi. `N`/`PI`/`VA` nom, favicon va brendni; `P` administrator parolini belgilaydi. `V1`/`API` API’ni, `R302` yo‘naltirishlarni, `T` bulut provayderining yo‘naltirish xatti-harakatini boshqaradi. `VP`/`AP` fon rasmlari, `VPS`/`APS` ularning xiraligi. `WM` Movi subtitr o‘lchamini, `PBN` boshqaruv panelining shaffofligini o‘zgartiradi. `DB`/`D1`/`KV` saqlashni tanlaydi; `US`/`UI`/`UH`/`UD` Umami’ni sozlaydi. `RP_HTTP_PORT` standart `12067`. Aniq qiymatlar [inglizcha README](README.en.md)da keltirilgan.

## Subtitr va til

ASS uchun ommaviy HTTP(S) URL kiriting. MKV odatda birinchi ichki ASS trekni ishlatadi; **H5 difficult playback** shu videoni Movi’da ijro etib, ichki trekni tanlashga imkon beradi. Audio sinxron LRC fayllarini qabul qiladi; **Multilingual lyrics** beshta LRC URL manzilini taqdim etadi: asosiy matn, tarjima, romanizatsiya va yana ikki til. Server so‘rovlarni proksi qilib, brauzerdagi odatiy CORS cheklovlarini chetlab o‘tadi. Mamlakat yoki brauzer tili tilni tanlashi mumkin; tarixiy tillar va `lzh` qo‘lda tanlanadi.

## Tuzilma va litsenziya

Ilova kodi `src/`, statik fayllar `public/`, skriptlar `scripts/` ichida. Re Player’ning asl kodi MIT litsenziyasida; bog‘liqliklar o‘z litsenziyalariga ega. [Uchinchi tomon bildirishnomalari](../THIRD-PARTY-NOTICES.md), [lotincha README](../README.md), [inglizcha](README.en.md), [xitoycha](README.zh.md) va [yaponcha](README.ja.md) hujjatlarni ko‘ring.
