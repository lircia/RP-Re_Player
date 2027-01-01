# 🎬 Re Player (RP)

**Raccolta multimediale basata su collegamenti, realizzata con Astro e Cloudflare Workers.**

## Informazioni sul progetto

L’amministratore monta collegamenti esterni a video, audio e immagini sotto il percorso virtuale `/root`. I visitatori esplorano l’albero e riproducono i contenuti nel browser. Il progetto non monta direttamente un servizio di archiviazione e non richiede un server dedicato.

## Avvio rapido

Requisiti: Node.js 22 o successivo e npm oppure pnpm.

```sh
npm install
npm run local
```

Il servizio locale è disponibile per impostazione predefinita su `http://127.0.0.1:12067`; modifica la porta con `RP_HTTP_PORT`. La password amministratore predefinita è `masteradmin`; cambiala con `P` e accedi da `/admin`. Per distribuire su Cloudflare Workers esegui `npm run cf:deploy`.

## Funzioni e percorsi

- Riproduzione di video, audio e immagini; mount virtuali sotto `/root`.
- Sottotitoli ASS con JASSUB/libass e testi LRC sincronizzati.
- 45 lingue selezionabili, cinque temi e statistiche dei visitatori.
- `/` è il lettore principale; `/<cartella>/...` apre direttamente i contenuti o le cartelle corrispondenti.
- I testi supportano cinque tracce LRC: principale, traduzione, romanizzazione e due lingue aggiuntive. Il montaggio dei file non è più supportato.
- `/Tree/...` riproduce contenuti di `/root/tree`; `/admin` gestisce mount e impostazioni.
- `/table` mostra l’attività e richiede la password amministratore.
- `/302` è disponibile con `R302=1`; `/api/v1` gestisce i mount da remoto.

## API

L’API è attiva per impostazione predefinita; `V1=false` la disabilita. `API` contiene chiavi separate da virgole, ad esempio `aress,oprt`. Se è vuota o assente, le richieste ricevono HTTP 502. L’API consente di elencare, consultare, aggiungere ed eliminare i record dei mount; l’eliminazione non cancella il file remoto. Consulta la [guida API](API_it.md).

## Cloudflare e archiviazione

`wrangler.toml` contiene il binding D1 `D1`. Per un altro account crea un database D1 e configura anche uno spazio KV chiamato `KV`. `DB=d1` è l’impostazione predefinita; `DB=kv` usa KV per mount e tema dei visitatori. Se entrambi mancano, viene usata la memoria. D1 crea automaticamente tabelle per mount, reindirizzamenti, avanzamento della riproduzione, eventi dei visitatori, impostazioni e tema.

## Variabili di ambiente

`A`/`B`/`C` impostano i contenuti introduttivi e la durata. `N`/`PI`/`VA` impostano nome, favicon e marchio; `P` è la password amministratore. `V1`/`API` controllano l’API, `R302` i reindirizzamenti e `T` il comportamento di reindirizzamento dei provider cloud. `VP`/`AP` sono gli sfondi e `VPS`/`APS` la loro opacità. `WM` regola la dimensione dei sottotitoli Movi; `PBN` la trasparenza della barra dei controlli. `DB`/`D1`/`KV` scelgono l’archiviazione; `US`/`UI`/`UH`/`UD` configurano Umami. `RP_HTTP_PORT` usa `12067` per impostazione predefinita. I valori accettati sono descritti nel [README inglese](README.en.md).

## Sottotitoli e lingue

Per un sottotitolo ASS inserisci un URL HTTP(S) pubblico. MKV usa per impostazione predefinita la prima traccia ASS incorporata; **H5 difficult playback** passa quel video a Movi e consente di scegliere le tracce incorporate. L’audio supporta LRC sincronizzati; **Multilingual lyrics** offre cinque URL LRC: testo principale, traduzione, romanizzazione e due lingue aggiuntive. Il server inoltra le richieste di sottotitoli e testi per evitare le normali limitazioni CORS del browser. Il paese o la lingua del browser possono scegliere la lingua; quelle storiche e `lzh` vanno selezionate manualmente.

## Struttura e licenza

Il codice dell’applicazione è in `src/`, i file statici in `public/` e gli script in `scripts/`. Il codice originale di Re Player è distribuito con licenza MIT; le dipendenze mantengono le proprie licenze. Consulta le [note di terze parti](../THIRD-PARTY-NOTICES.md), il [README latino](../README.md), [inglese](README.en.md), [cinese](README.zh.md) e [giapponese](README.ja.md).
