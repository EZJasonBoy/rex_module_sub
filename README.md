# Rex 模块订阅（自动同步）

把上游 Rex 模块文件同步到本仓库，固定 Raw 地址不变。GitHub Actions 每 12 小时（北京时间 08:27 / 20:27）自动拉取上游，有变化才提交；拉取失败的模块保留旧版，不会被清空。也可以在 Actions 页面手动 `Run workflow`。

## 导入方式

Rex 的模块导入只认单个 JS 文件（2026-12-30 实测：合集清单导入报错，单个 JS 正常）。逐个复制下面表格里的 Raw 地址，在 Rex「设置 → 模块 → 通过链接添加」里添加；之后在 Rex 里对模块点更新，就会拉本仓库的最新版。

仓库里的 `rex_module_sub.rex` 是 Forward 兼容的合集清单，Rex 当前加不进去，保留给 Forward 或以后 Rex 支持时用。

## 模块列表

| 模块 | 上游 | Raw 地址 |
| --- | --- | --- |
| 虎牙直播 | [ukonic/Rex-HuyaLive](https://github.com/ukonic/Rex-HuyaLive) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/huya/Rex-Huya-Live.js` |
| 通用弹幕 | [baranwang/rex-widget](https://github.com/baranwang/rex-widget) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/danmu-universal.js` |
| 通用弹幕（精简版） | [baranwang/rex-widget](https://github.com/baranwang/rex-widget) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/danmu-universal.lite.js` |
| 通用榜单 | [baranwang/rex-widget](https://github.com/baranwang/rex-widget) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/charts-universal.js` |
| YouTube Music | [baranwang/rex-widget](https://github.com/baranwang/rex-widget) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/youtube-music.js` |
| 李志 | [baranwang/rex-widget](https://github.com/baranwang/rex-widget) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/lizhi.js` |
| 网易云音乐 | [baranwang/rex-widget](https://github.com/baranwang/rex-widget) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/baranwang/netease-music.js` |

## HYJ1817/fw-modules 模块镜像

[HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) 的 `widgets/*.js` 成品模块镜像到 `modules/hyj1817/`，只同步可导入的模块 JS（不同步上游的文档、测试、脚本与配置），Raw 地址固定不变。同样逐个复制 Raw 地址导入；上游新增 `widgets/*.js` 会自动纳入同步。

| 模块 | 上游 | Raw 地址 |
| --- | --- | --- |
| 4KVM 播放源 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/4kvm-resource.js` |
| 91AV | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/av91.js` |
| Avbebe 播放源 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/avbebe-resource.js` |
| Avbebe | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/avbebe.js` |
| Bitch Lives | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/bitchlives.js` |
| Forward 最小校验模块 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/control.js` |
| 91短视频 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/dsp91.js` |
| FW 独立诊断 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/fw-diagnostics.js` |
| fw-probe.js | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/fw-probe.js` |
| fw-sourcecheck.js | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/fw-sourcecheck.js` |
| GetAV | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/getav.js` |
| girigiri 动漫 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/girigiri.js` |
| 51吃瓜 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/gua51.js` |
| Hanime 播放源 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/hanime-resource.js` |
| Hanime | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/hanime.js` |
| 黑桃短剧 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/heitao.js` |
| Hentaimama 播放源 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/hentaimama-resource.js` |
| Hentaimama | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/hentaimama.js` |
| HStream 播放源 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/hstream-resource.js` |
| HStream | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/hstream.js` |
| 欢爱视频 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/huanai.js` |
| huangguo-resource.js | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/huangguo-resource.js` |
| huangguo.js | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/huangguo.js` |
| Jable 播放源 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/jable-resource.js` |
| jable.js | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/jable.js` |
| JAVDay | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/javday.js` |
| maccms-source.js | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/maccms-source.js` |
| MemoJav | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/memojav.js` |
| MissAV 播放源 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/missav-resource.js` |
| MissAV | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/missav.js` |
| ONE一个 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/one.js` |
| Perverzija Tube | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/perverzija.js` |
| 分类 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/porn91.js` |
| 涩里番 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/serifan.js` |
| SupJav 新版 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/supjav-webox.js` |
| SupJav | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/supjav.js` |
| 糖心Vlog | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/tangxin.js` |
| XChina 播放源 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/xchina-resource.js` |
| XChina | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/xchina.js` |
| 夜未央 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/yeweiyang.js` |
| YinHentai 播放源 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/yinhentai-resource.js` |
| YinHentai | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/yinhentai.js` |
| 足控社 | [HYJ1817/fw-modules](https://github.com/HYJ1817/fw-modules) | `https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/hyj1817/zukong.js` |

Raw 直连不畅时可用加速前缀，例如虎牙直播：

```
https://ghfast.top/https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main/modules/huya/Rex-Huya-Live.js
https://cdn.jsdelivr.net/gh/EZJasonBoy/rex_module_sub@main/modules/huya/Rex-Huya-Live.js
```

注意 jsDelivr 对 `@main` 分支有最长 12 小时缓存，更新会比 Raw 慢一截；能直连 Raw 就用 Raw。

## 同步机制

- `sync_modules.py`（仅 Python 标准库）：逐个拉取上游文件，做大小/HTML 误抓/git blob SHA1 校验，失败保留旧版；全部失败才让 workflow 报错。
- baranwang 的仓库只有 TypeScript 源码，成品发布在 npm `@rexnow/*`，所以从 unpkg 同步成品文件（弹幕/榜单为作者的 REXENC 加密格式，与官方分发一致）。
- `HYJ1817/fw-modules` 只同步 `widgets/*.js` 成品模块到 `modules/hyj1817/`，从上游 git tree 自动发现新增模块，并校验 git blob SHA1。
- `manifest.json` 记录每个模块的版本、SHA256 和上游地址；`report.md` 是最近一次有变化的同步报告；无变化的运行不产生提交。

## 本地运行

```bash
python3 sync_modules.py
```

> 本仓库只同步第三方公开模块文件，版权归原作者；请仅访问已获授权的资源。
