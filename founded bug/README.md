# DBMS Bug List：Excel 维护

Excel 是唯一漏洞数据源。`founded bug` 和 `SEDS Lab` 两个网站共用 `data/bug-data.js`，不要手工修改该文件。

## 新增/修改/删除

1. 编辑并保存 `data/*.xlsx`，或把新 Excel 放入 `data/`；删除一个方法时移走对应 Excel。
2. 双击 `update-bug-data.cmd`。
3. 成功后刷新任一网站。

所有 Excel 自动发现，保留已有顺序，新工作簿追加到末尾。**不再需要手动登记 `workbooks.json` 或 `app.js`。** 方法标签、数量、筛选和下载链接都来自自动生成的清单。

## 自动监视

双击 `watch-bug-data.cmd`，保持窗口开启。保存、新增或删除 Excel 后，脚本等待文件稳定，再自动导入。浏览器刷新后显示更新内容。Ctrl+C 退出。监视只在窗口打开时运行，不会安装后台服务。

如果正在保存、文件被锁定或格式不正确，脚本保留上次成功的数据并提示问题，修正后自动重试。

## Excel 规范

使用第一张工作表，第一行必须包含：

| Program | ID | Bug ID | Bug Link | Bug Type | Status | Method |
| --- | --- | --- | --- | --- | --- | --- |
| MySQL | 1 | #12345 | https://bugs.mysql.com/bug.php?id=12345 | Logical Bug | Confirmed | MyMethod |

- 一份 Excel 对应一个 Method，不同工作簿不能使用同一个 Method。
- 空 Method 自动使用同表已填写的 Method；全部为空时使用 Excel 文件名（不含扩展名）。
- `Program` 或 `Bug ID` 为空的行跳过，字段首尾空格自动去除。
- `Bug Link` 必须是完整 HTTP(S) 链接。
- Status 建议为 Confirmed、Fixed、Waiting、Duplicated、Not a bug。
- Bug Type 建议为 Logical Bug、Crash、Simplification，保持拼写一致。
- 自动忽略 Excel 的 `~$` 临时锁文件。

## 生成文件

| 文件 | 用途 |
| --- | --- |
| `data/*.xlsx` | 手工维护的数据源 |
| `data/workbooks.json` | 自动生成的文件、方法与计数清单 |
| `data/bug-data.js` | 自动生成的 BUG_DATA 与 BUG_MANIFEST，支持直接打开本地网页 |
| `update-bug-data.py` | Python 标准库实现，无需 pip 安装 |
| `update-bug-data.cmd` | 一键导入 |
| `watch-bug-data.cmd` | 持续监视保存变化 |
| `test_update_bug_data.py` | 临时工作簿回归测试 |

命令行：

```powershell
py -3 update-bug-data.py
py -3 update-bug-data.py --watch
py -3 test_update_bug_data.py
```

没有 `py` 时可用 `python`。一键入口会检测解释器是否可运行，必要时回退到本机 Codex 随附的 Python（要求 Python 3.9+）。所有工作簿解析和验证完成后才替换网页快照，避免坏工作簿发布部分结果。

## 发布与排错

GitHub Pages 发布时提交并推送修改过的 Excel、生成的 `bug-data.js` 和 `workbooks.json`。监视器只更新本地文件，不负责上传。仅修改本地 Excel 不会改变线上页面。

没有更新时检查：修改的 Excel 是否在本目录 `data/`、是否保存、监视窗口是否开启或是否已运行一键导入、终端是否报告错误、线上文件是否已推送并部署。新增方法不再需要修改任何网页代码。
