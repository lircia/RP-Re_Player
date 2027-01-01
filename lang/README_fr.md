# 🎬 Re Player (RP)

**Bibliothèque multimédia par liens, conçue avec Astro et Cloudflare Workers.**

## Présentation

L’administrateur monte des liens externes vers des vidéos, sons et images sous le chemin virtuel `/root`. Les visiteurs parcourent l’arborescence et lisent les médias dans leur navigateur. Aucun fournisseur de stockage n’est monté directement et aucun serveur dédié n’est nécessaire.

## Démarrage rapide

Prérequis : Node.js 22 ou version ultérieure, ainsi que npm ou pnpm.

```sh
npm install
npm run local
```

Le service local écoute par défaut sur `http://127.0.0.1:12067` ; modifiez le port avec `RP_HTTP_PORT`. Le mot de passe administrateur par défaut est `masteradmin` ; changez-le avec `P` et connectez-vous sur `/admin`. Déployez sur Cloudflare Workers avec `npm run cf:deploy`.

## Fonctions et routes

- Lecture de vidéos, sons et images ; montages virtuels sous `/root`.
- Sous-titres ASS avec JASSUB/libass et paroles LRC synchronisées.
- 45 langues disponibles, cinq thèmes et statistiques des visiteurs.
- `/` est le lecteur principal ; `/<dossier>/...` ouvre directement les médias ou dossiers correspondants.
- Les paroles prennent en charge cinq pistes LRC : principale, traduction, romanisation et deux autres langues. Le montage de fichiers n’est plus disponible.
- `/Tree/...` lit les médias de `/root/tree` ; `/admin` gère les montages et paramètres.
- `/table` affiche l’activité et exige le mot de passe administrateur.
- `/302` est disponible avec `R302=1` ; `/api/v1` gère les montages à distance.

## API

L’API est activée par défaut ; `V1=false` la désactive. `API` contient des clés séparées par des virgules, par exemple `aress,oprt`. Si la valeur est vide ou absente, les requêtes renvoient HTTP 502. L’API permet de lister, consulter, ajouter et supprimer les enregistrements de montage. La suppression ne retire pas le fichier distant. Consultez le [guide API](API_fr.md).

## Cloudflare, stockage et variables

`wrangler.toml` contient la liaison D1 `D1`. Pour un autre compte, créez une base D1 et configurez aussi un espace KV nommé `KV`. `DB=d1` est la valeur par défaut ; `DB=kv` utilise KV pour les montages et le thème visiteur. Sans D1 ni KV, le stockage en mémoire est utilisé. Les tables D1 pour les montages, redirections, progressions de lecture, événements, paramètres et thème sont créées automatiquement.

`A`/`B`/`C` règlent le média d’introduction et sa durée. `N`/`PI`/`VA` règlent le nom, le favicon et l’identité visuelle ; `P` est le mot de passe administrateur. `V1`/`API` règlent l’API, `R302` les redirections et `T` le comportement de redirection des fournisseurs cloud. `VP`/`AP` désignent les images d’arrière-plan ; `VPS`/`APS` leur opacité. `WM` règle la taille des sous-titres Movi et `PBN` la transparence de la barre de contrôle. `DB`/`D1`/`KV` sélectionnent le stockage ; `US`/`UI`/`UH`/`UD` configurent Umami. `RP_HTTP_PORT` vaut `12067` par défaut. Les valeurs précises figurent dans le [guide anglais](README.en.md).

## Médias et langues

Une URL HTTP(S) publique peut fournir un fichier ASS. Les MKV utilisent par défaut leur première piste ASS intégrée ; **H5 difficult playback** active Movi pour cette vidéo et permet de choisir les pistes intégrées. L’audio accepte les fichiers LRC synchronisés ; **Multilingual lyrics** propose cinq URL LRC : paroles principales, traduction, romanisation et deux langues supplémentaires. Le serveur relaie ces requêtes pour éviter les restrictions CORS habituelles du navigateur. Le pays ou la langue du navigateur peuvent choisir la langue ; les langues historiques et `lzh` nécessitent un choix manuel.

## Structure et licence

Le code est dans `src/`, les fichiers statiques dans `public/` et les scripts dans `scripts/`. Le code original de Re Player est sous licence MIT ; les dépendances gardent leurs propres licences. Consultez les [avis tiers](../THIRD-PARTY-NOTICES.md), le [README latin](../README.md), [anglais](README.en.md), [chinois](README.zh.md) et [japonais](README.ja.md).
