# Rex 模块订阅（自动同步）

[HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) 的分组订阅与模块文件镜像，固定 Raw 地址不变。GitHub Actions 每 12 小时（北京时间 08:27 / 20:27）自动拉取上游，有变化才提交；拉取失败的模块保留旧版，不会被清空。也可以在 Actions 页面手动 `Run workflow`。

## 分组订阅

复制所需分组的 Raw 链接，在 Rex 中添加为订阅。若客户端不支持订阅导入，见下方「单独导入」。

| 分组 | 包含内容 | 订阅地址 |
| --- | --- | --- |
| 里番 | Hentaimama、HStream、YinHentai、Hanime、girigiri | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/fw-hentai.fwd` |
| 短剧 | 黄果短剧、黑桃短剧 | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/fw-drama.fwd` |
| AV | MissAV、Jable、足控社、MemoJav 等 | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/fw-av.fwd` |
| 影视 | 4KVM 播放源、苹果CMS 聚合源 | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/fw-movie.fwd` |
| 订阅扩展 | 虎牙直播、通用弹幕/榜单、YouTube Music、李志、网易云音乐 | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/rex_module_sub.rex` |

订阅地址跟随 `main`，清单中的组件地址固定到本仓库的 Raw 路径。更新时刷新原有订阅即可，无需换地址；刚发布时可能短暂看到旧清单（GitHub Raw 约 5 分钟缓存）。组件与版本以各组 `.fwd` / `.rex` 为准。

> 2026-12-30 实测：把合集清单放进「添加模块」入口会报错，订阅清单要走「添加订阅」入口；不支持订阅的客户端请逐个导入单个 JS 文件。

## 单独导入

订阅中的模块也可单独安装：在 [`modules/hyj1817/`](modules/hyj1817/) 找到所需 `.js` 文件，复制 Raw 链接到 Rex「设置 → 模块 → 通过链接添加」；若首页与播放源拆成两个文件，请同时导入。例如：

```
https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/control.js
https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/huya/Rex-Huya-Live.js
https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/danmu-universal.js
```

Raw 直连不畅时可用加速前缀，例如：

```
https://ghfast.top/https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/fw-movie.fwd
https://cdn.jsdelivr.net/gh/EZJasonBoy/rex_module_sub@main/fw-movie.fwd
```

注意 jsDelivr 对 `@main` 分支有最长 12 小时缓存，更新会比 Raw 慢一截；能直连 Raw 就用 Raw。

## 同步机制

- `sync_modules.py`（仅 Python 标准库）：逐个拉取上游文件，做大小/HTML 误抓/git blob SHA1 校验，失败保留旧版；全部失败才让 workflow 报错。
- `HYJ1817/fw-modules` 的 `widgets/*.js` 镜像到 `modules/hyj1817/`；`fw-*.fwd` 分组清单与 `icon.png` 同步后，组件与图标地址自动改写为本仓库固定 Raw 地址，上游新增模块自动纳入同步。
- baranwang 的仓库只有 TypeScript 源码，成品发布在 npm `@rexnow/*`，所以从 unpkg 同步成品文件（弹幕/榜单为作者的 REXENC 加密格式，与官方分发一致）。
- `manifest.json` 记录每个模块的版本、SHA256、上游地址与分组配置指纹；`report.md` 是最近一次有变化的同步报告；无变化的运行不产生提交。

## 本地运行

```bash
python3 sync_modules.py
```

> 本仓库只同步第三方公开模块文件，版权归原作者；请仅访问已获授权的资源。
