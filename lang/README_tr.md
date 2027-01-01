# 🎬 Re Player (RP)

**Astro ve Cloudflare Workers ile oluşturulmuş bağlantı tabanlı medya kitaplığı.**

## Proje hakkında

Yönetici, harici video, ses ve görsel bağlantılarını sanal `/root` yolunun altına bağlar. Ziyaretçiler klasör ağacında gezinip medyayı tarayıcıda oynatır. Doğrudan bir depolama sağlayıcısı bağlanmaz ve özel bir sunucu gerekmez.

## Hızlı başlangıç

Node.js 22 veya üstü ile npm ya da pnpm gerekir.

```sh
npm install
npm run local
```

Yerel hizmet varsayılan olarak `http://127.0.0.1:12067` adresinde dinler; bağlantı noktasını `RP_HTTP_PORT` ile değiştirin. Varsayılan yönetici parolası `masteradmin` değeridir; `P` ile değiştirip `/admin` sayfasından giriş yapın. Cloudflare Workers'a dağıtmak için `npm run cf:deploy` çalıştırın.

## Özellikler ve yollar

- Video, ses ve görsel oynatma; `/root` altında sanal mount'lar.
- JASSUB/libass ile ASS altyazıları ve eşzamanlı LRC şarkı sözleri.
- Seçilebilir 45 dil, beş tema ve ziyaretçi analitiği.
- `/` ana oynatıcıdır; `/<klasör>/...` ilgili medyayı veya klasörü doğrudan açar.
- Şarkı sözleri beş LRC izini destekler: ana metin, çeviri, romanizasyon ve iki ek dil. Dosya bağlama artık desteklenmiyor.
- `/Tree/...`, `/root/tree` içeriğini oynatır; `/admin` mount ve ayarları yönetir.
- `/table` ziyaretçi etkinliğini gösterir ve yönetici parolası ister.
- `R302=1` iken `/302` kullanılabilir; `/api/v1` uzaktan mount yönetimi sağlar.

## API

API varsayılan olarak açıktır; `V1=false` kapatır. `API` değişkeni `aress,oprt` gibi virgülle ayrılmış anahtarlar alır. Değer boş veya tanımsızsa istekler HTTP 502 döndürür. API mount kayıtlarını listeler, görüntüler, ekler ve siler; silme uzak dosyayı kaldırmaz. [API kılavuzuna](API_tr.md) bakın.

## Cloudflare ve depolama

`wrangler.toml`, `D1` adlı D1 binding'i içerir. Başka bir hesapta D1 veritabanı oluşturup `KV` adlı KV ad alanını da yapılandırın. `DB=d1` varsayılandır; `DB=kv`, mount'lar ve ziyaretçi teması için KV kullanır. İkisi de yoksa bellek depolaması kullanılır. Mount, yönlendirme, oynatma ilerlemesi, ziyaretçi olayları, ayarlar ve tema için D1 tabloları otomatik oluşturulur.

## Ortam değişkenleri

`A`/`B`/`C` giriş medyasını ve süresini belirler. `N`/`PI`/`VA` ad, favicon ve markalamayı; `P` yönetici parolasını ayarlar. `V1`/`API` API'yi, `R302` yönlendirmeleri ve `T` bulut sağlayıcısı yönlendirme davranışını kontrol eder. `VP`/`AP` arka plan görselleri, `VPS`/`APS` saydamlık değerleridir. `WM` Movi altyazı boyutunu, `PBN` kontrol çubuğu saydamlığını değiştirir. `DB`/`D1`/`KV` depolamayı seçer; `US`/`UI`/`UH`/`UD` Umami'yi yapılandırır. `RP_HTTP_PORT` varsayılan olarak `12067` değerindedir. Kabul edilen değerlerin ayrıntıları [İngilizce README](README.en.md) içindedir.

## Altyazılar ve dil

ASS için herkese açık bir HTTP(S) adresi verin. MKV varsayılan olarak ilk gömülü ASS izini kullanır; **H5 difficult playback** o videoyu Movi'ye geçirir ve gömülü izlerin seçilmesini sağlar. Ses, eşzamanlı LRC dosyalarını destekler; **Multilingual lyrics** beş LRC URL alanı sunar: ana metin, çeviri, romanizasyon ve iki ek dil. Sunucu, yaygın tarayıcı CORS kısıtlamalarını aşmak için altyazı ve şarkı sözü isteklerini iletir. Ülke veya tarayıcı dili seçimi yapılabilir; tarihî diller ve `lzh` elle seçilmelidir.

## Yapı ve lisans

Uygulama kodu `src/`, statik dosyalar `public/`, betikler `scripts/` içindedir. Re Player'ın özgün kodu MIT lisanslıdır; bağımlılıklar kendi lisanslarını korur. [Üçüncü taraf bildirimlerine](../THIRD-PARTY-NOTICES.md), [Latince README'ye](../README.md), [İngilizce](README.en.md), [Çince](README.zh.md) ve [Japonca](README.ja.md) belgelere bakın.
