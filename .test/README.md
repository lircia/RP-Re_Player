# Re Player API test examples

这个文件夹放的是用于本地测试 Workers 部署的 `/api/v1` 示例脚本。

## 环境要求

- Python 3.8 或更高版本
- 不需要安装第三方依赖，脚本只使用 Python 标准库

如果 Windows 上 `python` 命令不可用，请把下面命令中的 `python` 换成 `py`。

## 域名

脚本内置两个域名别名：

| 别名 | 地址 |
| --- | --- |
| `reins` | `https://rp.reins.cyou` |
| `ccwu` | `https://rp.rein.ccwu.cc` |

也可以用 `--domain` 直接传完整 URL。

## 设置 API 密钥

Workers 端的 `API` 变量可以配置多个用逗号分隔的密钥，例如 `aress,oprt`。调用时每次只发送其中一个。

PowerShell：

```powershell
$env:RP_API_KEY = "aress"
```

也可以使用 `--key` 参数：

```powershell
python .\test\api_example.py list --domain reins --key aress
```

## 示例

列出两个域名上的挂载文件名：

```powershell
python .\test\api_example.py list --domain reins
python .\test\api_example.py list --domain ccwu
```

查看一条挂载，可以使用 `--path`、`--id` 或 `--name`：

```powershell
python .\test\api_example.py view --domain reins --name rein.mp4
python .\test\api_example.py view --domain ccwu --path /root/movies/rein.mp4
```

添加一条视频挂载：

```powershell
python .\test\api_example.py add --domain reins `
  --folder /root/demo `
  --name demo.mp4 `
  --url https://example.com/demo.mp4 `
  --kind video `
  --poster https://example.com/demo.jpg
```

删除一条挂载；默认会要求确认，加 `--yes` 可直接执行：

```powershell
python .\test\api_example.py delete --domain reins --name demo.mp4
python .\test\api_example.py delete --domain ccwu --path /root/demo/demo.mp4 --yes
```

需要查看完整 JSON 响应时加 `--json`：

```powershell
python .\test\api_example.py list --domain reins --json
```

## 状态码

- `200` / `201`：成功
- `400`：请求字段无效或路径冲突
- `401`：API 密钥缺失或错误
- `404`：API 已通过 `V1=false` 关闭，或挂载不存在
- `502`：Workers 端 `API` 变量为空，未配置任何密钥

删除只移除本站的挂载记录，不会删除上游 URL 对应的文件。完整接口说明见 [API_zh.md](../API_zh.md)。

如果两个域名返回 `HTTP 404: non-JSON response from server`，通常表示该域名还在运行旧版本代码。请先部署当前项目，再重新测试。
