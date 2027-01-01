# 🎬 Re Player (RP)

**Linkbasierte Medienbibliothek mit Astro und Cloudflare Workers.**

## Überblick

Administratoren binden externe Video-, Audio- und Bild-URLs unter dem virtuellen Pfad `/root` ein. Besucher durchsuchen den Verzeichnisbaum und spielen Medien im Browser ab. Es wird kein Speicheranbieter direkt eingebunden und kein eigener Server benötigt.

## Schnellstart

Voraussetzung: Node.js 22 oder neuer sowie npm oder pnpm.

```sh
npm install
npm run local
```

Der lokale Dienst ist standardmäßig unter `http://127.0.0.1:12067` erreichbar; `RP_HTTP_PORT` ändert den Port. Das Standardpasswort lautet `masteradmin`; mit `P` lässt es sich ändern. Melde dich unter `/admin` an. Deployment auf Cloudflare Workers: `npm run cf:deploy`.

## Funktionen und Routen

- Video, Audio und Bilder in einem Player; virtuelle Mounts unter `/root`.
- ASS-Untertitel mit JASSUB/libass und synchronisierte LRC-Texte.
- 45 auswählbare Sprachen, fünf Designs und Besucherstatistiken.
- `/` ist der Hauptplayer; `/<Ordner>/...` öffnet die zugehörigen Medien oder Ordner direkt.
- Liedtexte unterstützen fünf LRC-Spuren: Haupttext, Übersetzung, Romanisierung und zwei weitere Sprachen. Datei-Mounts werden nicht mehr unterstützt.
- `/Tree/...` spielt Medien aus `/root/tree`; `/admin` verwaltet Mounts und Einstellungen.
- `/table` zeigt Besucheraktivität und erfordert das Adminpasswort.
- `/302` ist mit `R302=1` verfügbar; `/api/v1` verwaltet Mounts remote.

## API

Die API ist standardmäßig aktiv; `V1=false` schaltet sie ab. `API` enthält durch Kommas getrennte Schlüssel, etwa `aress,oprt`. Fehlt der Schlüssel oder ist er leer, antwortet die API mit HTTP 502. Unterstützt werden Auflisten, Anzeigen, Hinzufügen und Löschen von Mount-Einträgen. Beim Löschen wird nur der Eintrag entfernt, nicht die entfernte Datei. Siehe [API-Dokumentation](API_de.md).

## Cloudflare, Speicher und Variablen

`wrangler.toml` enthält die D1-Bindung `D1`. Für ein anderes Cloudflare-Konto eine D1-Datenbank anlegen und zusätzlich den KV-Namespace `KV` konfigurieren. `DB=d1` ist voreingestellt; `DB=kv` nutzt KV für Mounts und Besucherthema. Sind D1 und KV nicht verfügbar, wird der Speicher im Arbeitsspeicher verwendet. D1-Tabellen für Mounts, Weiterleitungen, Wiedergabefortschritt, Besucherereignisse, Einstellungen und Thema werden automatisch angelegt.

`A`/`B`/`C` steuern Intro-Medien und Dauer. `N`/`PI`/`VA` steuern Name, Favicon und Branding; `P` ist das Adminpasswort. `V1`/`API` konfigurieren die API, `R302` Weiterleitungen und `T` das Weiterleitungsverhalten für Cloud-Anbieter. `VP`/`AP` sind Hintergrundbilder, `VPS`/`APS` deren Deckkraft. `WM` stellt die Movi-Untertitelgröße ein, `PBN` die Transparenz der Steuerleiste. `DB`/`D1`/`KV` wählen den Speicher; `US`/`UI`/`UH`/`UD` konfigurieren Umami. `RP_HTTP_PORT` verwendet standardmäßig `12067`. Genaue Werte stehen im [englischen README](README.en.md).

## Medien und Sprache

Für ASS-Untertitel kann eine öffentliche HTTP(S)-URL angegeben werden. MKV verwendet standardmäßig die erste eingebettete ASS-Spur. **H5 difficult playback** aktiviert Movi für dieses Video und ermöglicht die Auswahl eingebetteter Spuren. Audiodateien können synchronisierte LRC-Texte laden; **Multilingual lyrics** bietet fünf LRC-URL-Felder: Haupttext, Übersetzung, Romanisierung und zwei weitere Sprachen. Der Server leitet Untertitel- und Liedtextanfragen weiter, um übliche CORS-Beschränkungen zu umgehen. Land und Browsersprache können die Sprache wählen; historische Sprachen und `lzh` müssen manuell gewählt werden.

## Aufbau und Lizenz

Anwendungscode liegt in `src/`, statische Dateien in `public/`, Skripte in `scripts/`. Der ursprüngliche Re-Player-Code steht unter MIT; Abhängigkeiten behalten ihre jeweiligen Lizenzen. Siehe [Hinweise zu Drittanbietern](../THIRD-PARTY-NOTICES.md), [Latein](../README.md), [Englisch](README.en.md), [Chinesisch](README.zh.md) und [Japanisch](README.ja.md).
