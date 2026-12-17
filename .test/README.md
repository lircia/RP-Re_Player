# Re Player API v1 本地测试页

`.test/index.html` 是一个纯静态页面，用来在本地调用 Workers 上的 `/api/v1` 接口。

## 打开方式

推荐在项目根目录启动一个本地静态服务器：

```powershell
py -m http.server 8080 --directory .test
```

然后访问：

```text
http://127.0.0.1:8080
```

也可以直接双击 `index.html` 打开。若浏览器限制 `file://` 页面的跨域请求，请改用上面的本地服务器方式。

## 页面功能

- 切换 `reins` / `ccwu` 两个 Workers 域名，或填写其他完整 URL
- 输入 `API` 变量中的一个 key
- 列出挂载路径（隐藏 `/root` 前缀）
- 按 `name`、`path` 或 `id` 查看挂载
- 添加挂载，支持视频、音频、图片和文件类型及可选字段
- 显示 HTTP 状态、耗时和 JSON 响应

内置域名：

| 别名 | 地址 |
| --- | --- |
| `reins` | `https://rp.reins.cyou` |
| `ccwu` | `https://rp.rein.ccwu.cc` |

## API 密钥

Workers 端的 `API` 变量可以配置多个 key，例如：

```text
aress,oprt
```

页面每次只填写其中一个 key，不要填写完整的逗号分隔值。页面不会保存或上传密钥。

## 说明

- `V1` 为空、未设置或为 `true` 时接口开启；`V1=false` 时返回 `404`。
- `API` 为空或未设置时返回 `502`，表示未配置密钥。
- 列表返回的路径省略了 `/root` 前缀，例如 `/movies/movie.mp4`；可直接作为 `path` 参数用于查看接口。
- 本地页面需要最新部署的 API 代码；旧部署会返回 HTML 404。API v1 已添加 CORS 预检支持，允许本地页面跨域调用。
- 完整接口说明见项目根目录的 [API_zh.md](../API_zh.md)。
