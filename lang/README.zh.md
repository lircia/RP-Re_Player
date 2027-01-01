# 🎬 Re Player Local

Local 是 Re Player 的核心精简分支，保留播放器、媒体库、后台、伪挂载与代理能力，移除了与本地使用无关的扩展页面、统计和展示型功能。

[Latina](README.md) · [English](README.en.md)

## 📝 项目定位

- 默认入口为 `/Local`，根路径 `/` 会重定向到 `/Local`。
- 只保留默认、亮色、暗色三套访客主题。
- 不提供自定义 404、`/Re`、`/Loading`、`/302`、`/table` 和 `/tree/...` 页面；访问不存在的路由时使用框架普通 404。
- 删除访客统计、播放统计、访问埋点和 Umami 集成。
- 保留后台与伪挂载功能。删除的是独立 `/tree/...` 播放页，后台的挂载配置仍然保留。
- 仓库不包含字体二进制和测试媒体；字幕字体在运行时从远程获取。

## 🚀 快速开始

### 环境要求

- Node.js 24 LTS
- npm
- 部署时需要可用的 Cloudflare Workers、D1，按需配置 KV

### 本地运行

Windows 下双击 `Local.cmd` 即可。脚本会先检查所需依赖，只有缺失时才安装生产依赖。复制 `.env.example` 为 `.env` 并按需修改后，也可以手动运行：

```bash
npm ci --omit=dev --no-audit --no-fund
npm run local
```

该命令先构建，再启动本地运行器。如需源码检查，或需要使用 `npm run dev` / `npm run cf:deploy`，请先安装开发依赖：

```bash
npm ci --include=dev --no-audit --no-fund
npm run dev
```

### 部署到 Cloudflare Workers

```bash
npm run cf:deploy
```

## ✨ 核心功能

- **多格式播放**：视频、音频和图片统一播放。
- **链接伪挂载**：将外部媒体链接映射到 `/root` 下的固定路径。
- **ASS 字幕**：通过 JASSUB/libass 在浏览器中渲染，支持内嵌字幕与 Movi 播放路径。
- **远程字幕字体**：从 GitHub Raw、两个镜像及本站字体代理竞速获取，Google Fonts 作为兜底。
- **LRC 歌词**：同步高亮和滚动，支持双语歌词。
- **多语言界面**：支持 45 种语言选择，可使用国家与浏览器语言自动识别。
- **媒体代理**：保留媒体、字幕、封面、下载和 Range 请求代理。
- **本地文件夹 API**：供本地运行器读取配置目录。
- **后台管理**：管理伪挂载、主题和运行时选项。
- **远程 API**：保留 `/api/v1` 伪挂载管理接口。

## 🌐 路由

| 路由 | 说明 |
| --- | --- |
| `/` | 重定向到 `/Local` |
| `/Local` | 访客媒体库 |
| `/Local/Pash/...` | 伪挂载媒体路径 |
| `/admin` | 管理后台，需要管理员密码 |
| `/api/v1` | 伪挂载远程管理 API；详见 [API_zh.md](API_zh.md) |
| 其他未知路径 | 普通 404，不提供自定义错误页 |

`/404`、`/Re`、`/Loading`、`/302`、`/table`、`/tree/...` 不再作为页面提供。

## 🎨 主题

访客主题固定为三套：

- `default`
- `light`
- `dark`

旧主题名称或未知主题值会规范化为 `default`。

## 🔤 字幕字体

字幕字体不保存在 `public/fonts`，也不会随构建产物打包。播放器按以下方式获取：

1. 读取 `public/subtitle-fonts.json`，将 ASS 中的字体名称映射到字体路径。
2. 对同一候选字体同时请求 GitHub Raw、`hello.rein.ccwu.cc`、`hello.reins.cyou` 镜像及本站 `/api/public/font` 代理，采用先成功返回的结果。
3. GitHub 清单中没有可用文件时，使用 Google Fonts CSS 与字体文件作为兜底。
4. 单次字体请求有超时、文件大小与 URL 白名单限制。

字体来源根地址为：

```text
https://raw.githubusercontent.com/lircia/RP-Re_Player/main/public/fonts/
```

镜像使用 `https://hello.rein.ccwu.cc/<GitHub Raw URL>` 和
`https://hello.reins.cyou/<GitHub Raw URL>` 格式。单个镜像不可用时只淘汰该候选，不影响其他来源。

## 🔌 媒体与 API

- `/api/v1` 提供伪挂载的列出、查看、添加和删除操作，使用 `API` 环境变量配置密钥。接口说明见 [API_zh.md](API_zh.md)。
- `/api/public/sub`、`/api/public/cover`、`/api/public/download` 等公共代理端点继续服务于字幕、封面和媒体访问。
- `/api/admin/local-folder` 供本地运行器浏览和挂载本地目录。

## ☁️ 存储

D1 绑定名必须为 `D1`。精简版自动创建：

| 数据表 | 用途 |
| --- | --- |
| `rp_pseudo_links` | 伪挂载配置 |
| `rp_settings` | 持久化的管理员相关设置 |
| `rp_visitor_theme` | 访客主题 |

当 `DB=kv` 且存在 `KV` 绑定时，伪挂载和主题可使用 KV；否则回退到 D1 或内存存储。播放进度保存在浏览器 Cookie 中，不写入 D1。

## 🔧 环境变量

| 变量 | 用途 |
| --- | --- |
| `N` | 站点名称，默认 `Re-Player` |
| `VA` | 顶部品牌显示方式 |
| `PI` | 自定义 favicon URL |
| `P` | 管理员密码 |
| `T` | 允许或禁用云厂商临时跳转策略 |
| `V1` | 是否启用 `/api/v1` |
| `API` | `/api/v1` 密钥列表，多个密钥用逗号分隔 |
| `RP_HTTP_PORT` | 本地 HTTP 端口，默认 `12067` |
| `VP` / `AP` | 访客页与后台背景图 URL |
| `VPS` / `APS` | 对应背景图不透明度，默认 `100` |
| `WM` | Movi 字幕大小倍率，默认 `0.6` |
| `PBN` | 视频控制栏玻璃背景不透明度，默认 `0.12` |
| `DB` | 伪挂载与主题存储模式：`d1` 或 `kv` |
| `D1` | D1 绑定 |
| `KV` | 可选 KV 绑定 |

Cloudflare 上的绝对本地路径不可用；请使用 HTTP(S) 地址或 `public` 下的站内路径。

## 📁 目录结构

```text
RP-Local
├── src/
│   ├── components/
│   ├── layouts/
│   ├── lib/
│   ├── pages/
│   │   ├── Local/
│   │   ├── api/
│   │   ├── admin.astro
│   │   └── index.astro
│   ├── styles/
│   └── types/
├── public/
│   ├── poster.svg
│   ├── site-icon.png
│   └── subtitle-fonts.json
├── scripts/
├── .env.example
├── Local.cmd
├── astro.config.mjs
├── wrangler.toml
└── package.json
```

## 📄 许可证

原始项目采用 MIT License。第三方依赖继续遵循各自许可证，详情见 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)。
