# 🎬 Re Player API (v1) · Bahasa Melayu

**API `/api/v1` menyokong senarai, butiran, penambahan dan pemadaman rekod lekap jauh.**

## Bahasa Melayu · Configuración

- `V1`: `true` (valor predeterminado), vacío o ausente mantiene la API activada; `false` la desactiva con HTTP 404.
- `API`: claves separadas por comas, por ejemplo `aress,oprt`. Una clave vacía o ausente devuelve HTTP 502.
- Envía una clave mediante `Authorization: Bearer aress` o `X-API-Key: aress`. Una clave no válida devuelve HTTP 401.

## Bahasa Melayu · Operaciones

| Ruta | Uso |
| --- | --- |
| `GET /api/v1/list` | Memulangkan laluan lekap sahaja; awalan `/root` digugurkan. |
| `GET /api/v1/view?path=/root/file.mp4` | Consulta la ficha completa de un montaje. |
| `DELETE /api/v1/delete` | Elimina el registro local del montaje; no borra el archivo remoto. |
| `POST /api/v1/add` | Crea un registro de montaje a partir de la ruta y la URL remota. |

La lista devuelve rutas relativas a `/root`. Para campos, formatos de petición, respuestas y ejemplos completos, consulta la [referencia detallada en inglés](API_en.md).

## Bahasa Melayu · Recursos

- [README en Bahasa Melayu](README_ms.md)
- [Referencia API latina](../API.md)
- [Referencia API en inglés](API_en.md)

