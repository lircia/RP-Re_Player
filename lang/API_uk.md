# 🎬 Re Player API (v1) · Українська

**API `/api/v1` дає змогу переглядати список, деталі, додавати й видаляти записи монтування.**

## Українська · Configuración

- `V1`: `true` (valor predeterminado), vacío o ausente mantiene la API activada; `false` la desactiva con HTTP 404.
- `API`: claves separadas por comas, por ejemplo `aress,oprt`. Una clave vacía o ausente devuelve HTTP 502.
- Envía una clave mediante `Authorization: Bearer aress` o `X-API-Key: aress`. Una clave no válida devuelve HTTP 401.

## Українська · Operaciones

| Ruta | Uso |
| --- | --- |
| `GET /api/v1/list` | Повертає лише шляхи монтувань; префікс `/root` пропускається. |
| `GET /api/v1/view?path=/root/file.mp4` | Consulta la ficha completa de un montaje. |
| `DELETE /api/v1/delete` | Elimina el registro local del montaje; no borra el archivo remoto. |
| `POST /api/v1/add` | Crea un registro de montaje a partir de la ruta y la URL remota. |

La lista devuelve rutas relativas a `/root`. Para campos, formatos de petición, respuestas y ejemplos completos, consulta la [referencia detallada en inglés](API_en.md).

## Українська · Recursos

- [README en Українська](README_uk.md)
- [Referencia API latina](../API.md)
- [Referencia API en inglés](API_en.md)

