#!/usr/bin/env python3
"""Sync Rex module files from upstream into this repository.

Only Python standard library. Run locally or from GitHub Actions:

    python3 sync_modules.py

Behaviour:
- Fetches each upstream file; on failure or a failed sanity check the
  existing local copy is kept untouched and the failure is reported.
- manifest.json / report.md / rex_module_sub.rex are rewritten only when
  a module actually changed, so unchanged runs produce no commit.
- Exits non-zero only when every source failed.
"""

import hashlib
import json
import re
import sys
import time
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent
RAW_BASE = "https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main"

# Each entry: one importable module file mirrored from upstream.
# baranwang/rex-widget publishes built files to npm (@rexnow/*) via unpkg;
# the git repo only holds TypeScript sources, so unpkg is the sync source.
SOURCES = [
    {
        "key": "huya-live",
        "title": "虎牙直播",
        "author": "ukonic",
        "upstream": "https://github.com/ukonic/Rex-HuyaLive",
        "url": "https://raw.githubusercontent.com/ukonic/Rex-HuyaLive/main/Rex-Huya-Live.js",
        "dest": "modules/huya/Rex-Huya-Live.js",
        "collection_id": "com.local.rex.huya.live.test",
        "in_collection": True,
    },
    {
        "key": "danmu-universal",
        "title": "通用弹幕",
        "author": "baranwang",
        "upstream": "https://github.com/baranwang/rex-widget/tree/main/apps/danmu-universal",
        "url": "https://unpkg.com/@rexnow/danmu-universal",
        "dest": "modules/baranwang/danmu-universal.js",
        "collection_id": "rexnow.danmu-universal",
        "in_collection": True,
    },
    {
        "key": "danmu-universal-lite",
        "title": "通用弹幕（精简版）",
        "author": "baranwang",
        "upstream": "https://github.com/baranwang/rex-widget/tree/main/apps/danmu-universal",
        "url": "https://unpkg.com/@rexnow/danmu-universal/lite",
        "dest": "modules/baranwang/danmu-universal.lite.js",
        "collection_id": "rexnow.danmu-universal.lite",
        "in_collection": False,
    },
    {
        "key": "charts-universal",
        "title": "通用榜单",
        "author": "baranwang",
        "upstream": "https://github.com/baranwang/rex-widget/tree/main/apps/charts-universal",
        "url": "https://unpkg.com/@rexnow/charts-universal",
        "dest": "modules/baranwang/charts-universal.js",
        "collection_id": "rexnow.charts-universal",
        "in_collection": True,
    },
    {
        "key": "youtube-music",
        "title": "YouTube Music",
        "author": "baranwang",
        "upstream": "https://github.com/baranwang/rex-widget/tree/main/apps/youtube-music",
        "url": "https://unpkg.com/@rexnow/youtube-music",
        "dest": "modules/baranwang/youtube-music.js",
        "collection_id": "rexnow.youtube-music",
        "in_collection": True,
    },
    {
        "key": "lizhi",
        "title": "李志",
        "author": "baranwang",
        "upstream": "https://github.com/baranwang/rex-widget/tree/main/apps/lizhi",
        "url": "https://unpkg.com/@rexnow/lizhi",
        "dest": "modules/baranwang/lizhi.js",
        "collection_id": "rexnow.lizhi",
        "in_collection": True,
    },
    {
        "key": "netease-music",
        "title": "网易云音乐",
        "author": "baranwang",
        "upstream": "https://github.com/baranwang/rex-widget/tree/main/apps/netease-music",
        "url": "https://unpkg.com/@rexnow/netease-music",
        "dest": "modules/baranwang/netease-music.js",
        "collection_id": "rexnow.netease-music",
        "in_collection": True,
    },
]


def fetch(url):
    """Return (bytes, final_url). Retries transient failures."""
    last_err = None
    for attempt in range(3):
        try:
            req = urllib.request.Request(
                url, headers={"User-Agent": "rex_module_sub-sync/1.0"}
            )
            with urllib.request.urlopen(req, timeout=60) as resp:
                return resp.read(), resp.url
        except Exception as err:  # noqa: BLE001 - report and keep old copy
            last_err = err
            if attempt < 2:
                time.sleep(5 * (attempt + 1))
    raise RuntimeError(str(last_err))


def sanity_check(data):
    if len(data) < 1024:
        return "file too small (%d bytes)" % len(data)
    head = data[:512].lstrip().lower()
    if head.startswith(b"<!doctype") or head.startswith(b"<html"):
        return "response looks like an HTML page, not a module file"
    return None


def extract_version(source, data, final_url):
    # unpkg redirects .../@rexnow/<pkg>@<version>/dist/... -> version in URL
    m = re.search(r"@rexnow/[^/@]+@([^/]+)/", final_url)
    if m:
        return m.group(1)
    # Plain JS modules declare version in the WidgetMetadata header.
    head = data[:2048].decode("utf-8", "ignore")
    m = re.search(r'"version"\s*:\s*"([^"]+)"', head)
    if m:
        return m.group(1)
    m = re.search(r'version\s*:\s*"([^"]+)"', head)
    return m.group(1) if m else ""


def load_old_manifest():
    path = ROOT / "manifest.json"
    if path.exists():
        try:
            return {e["key"]: e for e in json.loads(path.read_text("utf-8"))["modules"]}
        except Exception:  # noqa: BLE001
            return {}
    return {}


def main():
    old = load_old_manifest()
    entries = []
    failures = []
    changed = []

    for src in SOURCES:
        dest = ROOT / src["dest"]
        try:
            data, final_url = fetch(src["url"])
            problem = sanity_check(data)
            if problem:
                raise RuntimeError(problem)
        except Exception as err:  # noqa: BLE001
            failures.append((src["key"], str(err)))
            print("FAIL %s: %s (keeping existing copy)" % (src["key"], err))
            if src["key"] in old:
                entries.append(old[src["key"]])
            continue

        digest = hashlib.sha256(data).hexdigest()
        version = extract_version(src, data, final_url)
        entry = {
            "key": src["key"],
            "title": src["title"],
            "author": src["author"],
            "version": version,
            "upstream": src["upstream"],
            "source_url": src["url"],
            "path": src["dest"],
            "raw_url": "%s/%s" % (RAW_BASE, src["dest"]),
            "sha256": digest,
            "size": len(data),
        }
        entries.append(entry)

        if dest.exists() and hashlib.sha256(dest.read_bytes()).hexdigest() == digest:
            print("OK   %s v%s unchanged" % (src["key"], version or "?"))
        else:
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
            changed.append(src["key"])
            print("OK   %s v%s updated (%d bytes)" % (src["key"], version or "?", len(data)))

    if len(failures) == len(SOURCES):
        print("All sources failed; nothing written.")
        return 1

    # Rewrite generated files only when the module set actually changed,
    # so a no-change run produces no commit.
    old_sig = {k: (v.get("sha256"), v.get("version")) for k, v in old.items()}
    new_sig = {e["key"]: (e["sha256"], e["version"]) for e in entries}
    if old_sig == new_sig and not failures:
        print("No changes; manifest/report/collection left as-is.")
        return 0

    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%MZ")
    manifest = {"generated_at": now, "modules": entries}
    (ROOT / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", "utf-8"
    )

    by_key = {e["key"]: e for e in entries}
    collection = {
        "name": "rex_module_sub",
        "title": "Rex 模块订阅（EZJasonBoy 同步）",
        "description": "虎牙直播 + baranwang 通用弹幕/榜单/音乐模块，每 12 小时同步上游",
        "icon": "",
        "logo": "",
        "widgets": [
            {
                "id": src["collection_id"],
                "title": src["title"],
                "description": "",
                "requiredVersion": "0.0.1",
                "version": by_key[src["key"]]["version"] or "0.0.1",
                "author": src["author"],
                "icon": "",
                "url": by_key[src["key"]]["raw_url"],
            }
            for src in SOURCES
            if src["in_collection"] and src["key"] in by_key
        ],
    }
    (ROOT / "rex_module_sub.rex").write_text(
        json.dumps(collection, ensure_ascii=False, indent=2) + "\n", "utf-8"
    )

    lines = [
        "# 同步报告",
        "",
        "生成时间（UTC）：%s" % now,
        "",
        "| 模块 | 版本 | 大小 | 状态 |",
        "| --- | --- | --- | --- |",
    ]
    failed_keys = {k for k, _ in failures}
    for e in entries:
        status = "拉取失败，保留旧版" if e["key"] in failed_keys else (
            "已更新" if e["key"] in changed else "无变化"
        )
        lines.append(
            "| %s | %s | %d | %s |" % (e["title"], e["version"] or "-", e["size"], status)
        )
    if failures:
        lines += ["", "失败明细：", ""]
        lines += ["- `%s`：%s" % (k, msg) for k, msg in failures]
    (ROOT / "report.md").write_text("\n".join(lines) + "\n", "utf-8")

    print("Wrote manifest.json, rex_module_sub.rex, report.md")
    return 0


if __name__ == "__main__":
    sys.exit(main())
