# 🎬 Re Player (RP)

**Biblioteka multimediów oparta na linkach, zbudowana przy użyciu Astro i Cloudflare Workers.**

## O projekcie

Administrator dodaje zewnętrzne linki do filmów, dźwięku i obrazów pod wirtualną ścieżką `/root`. Odwiedzający przeglądają drzewo katalogów i odtwarzają media w przeglądarce. Projekt nie podłącza bezpośrednio dostawcy pamięci i nie wymaga własnego serwera.

## Szybki start

Wymagane są Node.js 22 lub nowszy oraz npm albo pnpm.

```sh
npm install
npm run local
```

Usługa lokalna domyślnie nasłuchuje pod `http://127.0.0.1:12067`; port zmienia `RP_HTTP_PORT`. Domyślne hasło administratora to `masteradmin`; zmień je zmienną `P` i zaloguj się przez `/admin`. Wdrożenie na Cloudflare Workers wykonuje `npm run cf:deploy`.

## Funkcje i ścieżki

- Odtwarzanie wideo, audio i obrazów; wirtualne mounty pod `/root`.
- Napisy ASS renderowane przez JASSUB/libass oraz zsynchronizowane teksty LRC.
- 45 języków do wyboru, pięć motywów i analityka odwiedzin.
- `/` jest głównym odtwarzaczem; `/<folder>/...` otwiera bezpośrednio odpowiednie multimedia lub foldery.
- Teksty obsługują pięć ścieżek LRC: główną, tłumaczenie, romanizację i dwa dodatkowe języki. Montowanie plików nie jest już obsługiwane.
- `/Tree/...` odtwarza zawartość `/root/tree`; `/admin` zarządza mountami i ustawieniami.
- `/table` pokazuje aktywność odwiedzających i wymaga hasła administratora.
- `/302` działa po ustawieniu `R302=1`; `/api/v1` zdalnie zarządza mountami.

## API

API jest domyślnie włączone; `V1=false` je wyłącza. `API` przyjmuje klucze oddzielone przecinkami, np. `aress,oprt`. Pusta lub brakująca wartość powoduje odpowiedź HTTP 502. API potrafi wyświetlić listę i szczegóły, dodawać oraz usuwać wpisy mountów. Usunięcie kasuje wpis, a nie plik zdalny. Zobacz [przewodnik API](API_pl.md).

## Cloudflare i przechowywanie danych

`wrangler.toml` zawiera binding D1 o nazwie `D1`. Dla innego konta utwórz bazę D1 oraz skonfiguruj przestrzeń KV o nazwie `KV`. `DB=d1` to wartość domyślna; `DB=kv` używa KV dla mountów i motywu odwiedzających. Gdy oba bindingi są niedostępne, używana jest pamięć. Tabele D1 dla mountów, przekierowań, postępu odtwarzania, zdarzeń, ustawień i motywu tworzą się automatycznie.

## Zmienne środowiskowe

`A`/`B`/`C` sterują materiałem wprowadzającym i czasem jego odtwarzania. `N`/`PI`/`VA` ustawiają nazwę, favicon i branding; `P` to hasło administratora. `V1`/`API` sterują API, `R302` przekierowaniami, a `T` zachowaniem przekierowań dostawców chmurowych. `VP`/`AP` to obrazy tła, `VPS`/`APS` ich krycie. `WM` ustawia rozmiar napisów Movi, `PBN` przezroczystość paska sterowania. `DB`/`D1`/`KV` wybierają magazyn; `US`/`UI`/`UH`/`UD` konfigurują Umami. `RP_HTTP_PORT` domyślnie ma wartość `12067`. Dokładne wartości opisuje [README po angielsku](README.en.md).

## Napisy i języki

Dla napisów ASS podaj publiczny adres HTTP(S). MKV domyślnie używa pierwszej osadzonej ścieżki ASS; **H5 difficult playback** przełącza ten film na Movi i pozwala wybrać ścieżkę. Audio obsługuje zsynchronizowane pliki LRC; **Multilingual lyrics** oferuje pięć adresów URL LRC: tekst główny, tłumaczenie, romanizację i dwa dodatkowe języki. Serwer pośredniczy w żądaniach napisów i tekstów, aby ominąć typowe ograniczenia CORS przeglądarki. Język może zostać dobrany według kraju lub przeglądarki; języki historyczne i `lzh` wybiera się ręcznie.

## Struktura i licencja

Kod aplikacji znajduje się w `src/`, pliki statyczne w `public/`, a skrypty w `scripts/`. Oryginalny kod Re Player jest na licencji MIT; zależności zachowują własne licencje. Zobacz [informacje o komponentach zewnętrznych](../THIRD-PARTY-NOTICES.md), README [łacińskie](../README.md), [angielskie](README.en.md), [chińskie](README.zh.md) i [japońskie](README.ja.md).
