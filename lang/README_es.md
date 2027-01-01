# 🎬 Re Player (RP)

**Biblioteca multimedia basada en enlaces, creada con Astro y Cloudflare Workers.**

## Acerca del proyecto

El administrador monta enlaces externos de vídeo, audio e imágenes bajo la ruta virtual `/root`. Los visitantes recorren el árbol y reproducen los archivos en el navegador. No se monta directamente ningún proveedor de almacenamiento y el proyecto no necesita un servidor dedicado.

## Inicio rápido

Requisitos: Node.js 22 o posterior y npm o pnpm.

```sh
npm install
npm run local
```

El servicio local escucha en `http://127.0.0.1:12067`; cambia el puerto con `RP_HTTP_PORT`. La contraseña administrativa predeterminada es `masteradmin`; cámbiala con `P` e inicia sesión en `/admin`. Para desplegar en Cloudflare Workers, ejecuta `npm run cf:deploy`.

## Funciones y rutas

- Reproduce vídeo, audio e imágenes; crea montajes virtuales bajo `/root`.
- Subtítulos ASS con JASSUB/libass y letras LRC sincronizadas.
- 45 idiomas seleccionables, cinco temas y analítica de visitas.
- `/` es el reproductor principal; `/<carpeta>/...` abre directamente los medios o carpetas correspondientes.
- Las letras admiten cinco pistas LRC: principal, traducción, romanización y dos idiomas adicionales. Los montajes de archivos ya no están disponibles.
- `/Tree/...` reproduce contenido de `/root/tree`; `/admin` gestiona montajes y ajustes.
- `/table` muestra actividad de visitantes y requiere la contraseña administrativa.
- `/302` está disponible con `R302=1`; `/api/v1` permite gestionar montajes remotamente.

## API

La API está activada de forma predeterminada; `V1=false` la desactiva. `API` contiene claves separadas por comas, por ejemplo `aress,oprt`. Si falta o está vacío, las solicitudes reciben HTTP 502. La API permite listar, consultar, añadir y eliminar registros de montaje. El borrado elimina el registro, no el archivo remoto. Consulta la [guía de la API](API_es.md).

## Cloudflare, almacenamiento y variables

`wrangler.toml` incluye el binding D1 `D1`. Para otra cuenta, crea una base D1 y configura también un espacio KV llamado `KV`. `DB=d1` es el valor predeterminado; `DB=kv` usa KV para los montajes y el tema de visitantes. Si ninguno está disponible, se usa almacenamiento en memoria. D1 crea automáticamente tablas para montajes, redirecciones, progreso de reproducción, eventos, ajustes y tema.

`A`/`B`/`C` controlan el contenido y la duración de la introducción. `N`/`PI`/`VA` controlan nombre, favicon e identidad visual; `P` es la contraseña administrativa. `V1`/`API` configuran la API, `R302` las redirecciones y `T` el comportamiento de redirección de proveedores de nube. `VP`/`AP` son las imágenes de fondo; `VPS`/`APS`, su opacidad. `WM` cambia el tamaño de subtítulos de Movi y `PBN`, la transparencia de la barra de controles. `DB`/`D1`/`KV` seleccionan almacenamiento; `US`/`UI`/`UH`/`UD` configuran Umami. `RP_HTTP_PORT` usa `12067` por defecto. El [README en inglés](README.en.md) detalla todos los valores admitidos.

## Subtítulos, letras e idioma

Puedes indicar una URL HTTP(S) pública para un subtítulo ASS. MKV usa de forma predeterminada su primera pista ASS integrada; **H5 difficult playback** cambia ese vídeo a Movi y permite elegir las pistas integradas. El audio admite letras LRC sincronizadas; **Multilingual lyrics** ofrece cinco URL de LRC: letra principal, traducción, romanización y dos idiomas adicionales. El servidor retransmite las solicitudes de subtítulos y letras para evitar las restricciones CORS habituales del navegador. El país o el idioma del navegador pueden seleccionar el idioma; los idiomas históricos y `lzh` requieren selección manual.

## Estructura y licencia

El código está en `src/`, los archivos estáticos en `public/` y los scripts en `scripts/`. El código original de Re Player usa la licencia MIT; las dependencias conservan sus propias licencias. Consulta los [avisos de terceros](../THIRD-PARTY-NOTICES.md), el [README latino](../README.md), el [inglés](README.en.md), el [chino](README.zh.md) y el [japonés](README.ja.md).
