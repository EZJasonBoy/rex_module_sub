# Rex 模块订阅（自动同步）

把上游 Rex 模块文件同步到本仓库，固定 Raw 地址不变。GitHub Actions 每 12 小时（北京时间 08:27 / 20:27）自动拉取上游，有变化才提交；拉取失败的模块保留旧版，不会被清空。也可以在 Actions 页面手动 `Run workflow`。

## 合集订阅（推荐）

Rex「设置 → 模块 → 通过链接添加」，粘贴：

```
https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/rex_module_sub.rex
```

合集包含：虎牙直播、通用弹幕、通用榜单、YouTube Music、李志、网易云音乐。

## 单独导入

| 模块 | 上游 | Raw 地址 |
| --- | --- | --- |
| 虎牙直播 | [ukonic/Rex-HuyaLive](https://github.com/ukonic/Rex-HuyaLive) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/huya/Rex-Huya-Live.js` |
| 通用弹幕 | [baranwang/rex-widget](https://github.com/baranwang/rex-widget) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/danmu-universal.js` |
| 通用弹幕（精简版） | [baranwang/rex-widget](https://github.com/baranwang/rex-widget) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/danmu-universal.lite.js` |
| 通用榜单 | [baranwang/rex-widget](https://github.com/baranwang/rex-widget) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/charts-universal.js` |
| YouTube Music | [baranwang/rex-widget](https://github.com/baranwang/rex-widget) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/youtube-music.js` |
| 李志 | [baranwang/rex-widget](https://github.com/baranwang/rex-widget) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/lizhi.js` |
| 网易云音乐 | [baranwang/rex-widget](https://github.com/baranwang/rex-widget) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/netease-music.js` |

Raw 直连不畅时可用加速前缀（合集内模块地址仍指向 Raw）：

```
https://ghfast.top/https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/rex_module_sub.rex
https://cdn.jsdelivr.net/gh/EZJasonBoy/rex_module_sub@main/rex_module_sub.rex
```

## 同步机制

- `sync_modules.py`（仅 Python 标准库）：逐个拉取上游文件，做大小/HTML 误抓检查，失败保留旧版；全部失败才让 workflow 报错。
- baranwang 的仓库只有 TypeScript 源码，成品发布在 npm `@rexnow/*`，所以从 unpkg 同步成品文件（弹幕/榜单为作者的 REXENC 加密格式，与官方分发一致）。
- `manifest.json` 记录每个模块的版本、SHA256 和上游地址；`report.md` 是最近一次有变化的同步报告；无变化的运行不产生提交。

## 本地运行

```bash
python3 sync_modules.py
```

> 本仓库只同步第三方公开模块文件，版权归原作者；请仅访问已获授权的资源。
