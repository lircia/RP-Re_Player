# 🎬 Re Player API (v1) · 한국어

**`/api/v1` API에서 원격 마운트 목록 조회, 상세 보기, 추가 및 삭제를 지원합니다.**

## 한국어 · Configuración

- `V1`: `true` (valor predeterminado), vacío o ausente mantiene la API activada; `false` la desactiva con HTTP 404.
- `API`: claves separadas por comas, por ejemplo `aress,oprt`. Una clave vacía o ausente devuelve HTTP 502.
- Envía una clave mediante `Authorization: Bearer aress` o `X-API-Key: aress`. Una clave no válida devuelve HTTP 401.

## 한국어 · Operaciones

| Ruta | Uso |
| --- | --- |
| `GET /api/v1/list` | 마운트 경로만 반환하며 `/root` 접두사는 생략합니다. |
| `GET /api/v1/view?path=/root/file.mp4` | Consulta la ficha completa de un montaje. |
| `DELETE /api/v1/delete` | Elimina el registro local del montaje; no borra el archivo remoto. |
| `POST /api/v1/add` | Crea un registro de montaje a partir de la ruta y la URL remota. |

La lista devuelve rutas relativas a `/root`. Para campos, formatos de petición, respuestas y ejemplos completos, consulta la [referencia detallada en inglés](API_en.md).

## 한국어 · Recursos

- [README en 한국어](README_ko.md)
- [Referencia API latina](../API.md)
- [Referencia API en inglés](API_en.md)

