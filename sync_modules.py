#!/usr/bin/env python3
"""Sync Rex module files and group subscriptions from upstream into this repo.

Only Python standard library. Run locally or from GitHub Actions:

    python3 sync_modules.py

Behaviour:
- Fetches each upstream file; on failure or a failed sanity check the
  existing local copy is kept untouched and the failure is reported.
- Mirrors HYJ1817/fw-modules' widgets/*.js into modules/hyj1817/ with fixed
  Raw URLs, discovered from the upstream git tree (new widgets appear automatically).
- Mirrors HYJ1817/fw-modules' group subscription files (fw-*.fwd) and icon.png,
  rewriting component/icon URLs to this repository's fixed Raw addresses.
- manifest.json / report.md / rex_module_sub.rex are rewritten only when
  a module actually changed, so unchanged runs produce no commit.
- Exits non-zero only when every source failed.
"""

import hashlib
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent
RAW_BASE = "https://raw.githubusercontent.com/EZJasonBoy/rex_module_sub/main"
FW_UPSTREAM = "https://github.com/HYJ1817/fw-modules"
FW_RAW_BASE = "https://raw.githubusercontent.com/HYJ1817/fw-modules/main"
FW_TREE_URL = "https://api.github.com/repos/HYJ1817/fw-modules/git/trees/main?recursive=1"
FW_GROUP_FILES = ("fw-hentai.fwd", "fw-drama.fwd", "fw-av.fwd", "fw-movie.fwd")
FW_ICON = "icon.png"
FW_ICON_URL = "%s/%s" % (RAW_BASE, FW_ICON)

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


def fetch(url, api=False):
    """Return (bytes, final_url). Retries transient failures."""
    last_err = None
    for attempt in range(3):
        try:
            headers = {"User-Agent": "rex_module_sub-sync/1.0"}
            if api:
                headers["Accept"] = "application/vnd.github+json"
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=60) as resp:
                return resp.read(), resp.url
        except Exception as err:  # noqa: BLE001 - report and keep old copy
            last_err = err
            if attempt < 2:
                time.sleep(5 * (attempt + 1))
    raise RuntimeError(str(last_err))


def git_blob_sha1(data):
    h = hashlib.sha1()
    h.update(b"blob %d\0" % len(data))
    h.update(data)
    return h.hexdigest()


def fetch_fw_tree():
    """Return upstream blob dict keyed by path, or None on failure."""
    try:
        raw, _ = fetch(FW_TREE_URL, api=True)
        tree = json.loads(raw)
        if tree.get("truncated"):
            raise RuntimeError("upstream tree response was truncated")
        return {
            item["path"]: item
            for item in tree.get("tree", [])
            if item.get("type") == "blob"
        }
    except Exception as err:  # noqa: BLE001
        print("FAIL fw-modules tree: %s (keeping existing copies)" % err)
        return None


def build_fw_sources(blobs, old, meta_map):
    """Discover widgets/*.js in HYJ1817/fw-modules; fall back to old manifest."""
    if blobs is None:
        return [
            {
                "key": k,
                "title": e.get("title", k),
                "author": "HYJ1817",
                "upstream": FW_UPSTREAM,
                "url": e.get("source_url", ""),
                "dest": e.get("path", ""),
                "collection_id": "hyj1817." + k[3:],
                "in_collection": False,
            }
            for k, e in sorted(old.items())
            if k.startswith("fw-") and e.get("path") and e.get("source_url")
        ]
    sources = []
    for path, blob in sorted(blobs.items()):
        if not (path.startswith("widgets/") and path.endswith(".js")):
            continue
        name = path[len("widgets/"):]
        if "/" in name:
            continue
        stem = Path(name).stem
        key = "fw-" + stem
        meta = meta_map.get("widgets/" + name, {})
        sources.append({
            "key": key,
            "title": meta.get("title") or old.get(key, {}).get("title", name),
            "author": meta.get("author") or "HYJ1817",
            "upstream": FW_UPSTREAM,
            "url": "%s/%s" % (FW_RAW_BASE, urllib.parse.quote(path, safe="/")),
            "dest": "modules/hyj1817/" + name,
            "collection_id": meta.get("id") or ("hyj1817." + stem),
            "in_collection": False,
            "git_sha": blob["sha"],
            "size": blob["size"],
            "meta_version": meta.get("version") or "",
        })
    return sources


def rewrite_group_url(url):
    """Point upstream widget/icon URLs at this repo's fixed Raw addresses."""
    m = re.search(r"/widgets/([^/]+\.js)$", url)
    if m:
        return "%s/modules/hyj1817/%s" % (RAW_BASE, m.group(1))
    if url.endswith("/icon.png"):
        return FW_ICON_URL
    return url


def sync_fw_configs(blobs, old_config_sig):
    """Sync fw-*.fwd group manifests and icon.png with rewritten URLs.

    Returns (meta_map, new_config_sig, changed_files, failures).
    """
    old_meta = {}
    if blobs is None:
        for name in FW_GROUP_FILES:
            path = ROOT / name
            if path.exists():
                try:
                    for w in json.loads(path.read_text("utf-8")).get("widgets", []):
                        m = re.search(r"/widgets/([^/]+\.js)$", w.get("url", ""))
                        if m:
                            old_meta["widgets/" + m.group(1)] = w
                except Exception:  # noqa: BLE001
                    pass
        return old_meta, old_config_sig, [], []

    meta_map = {}
    sig = {}
    changed = []
    failures = []
    targets = list(FW_GROUP_FILES) + [FW_ICON]
    for name in targets:
        blob = blobs.get(name)
        if not blob:
            failures.append((name, "missing in upstream tree"))
            continue
        src_url = "%s/%s" % (FW_RAW_BASE, urllib.parse.quote(name, safe="/"))
        try:
            data, _ = fetch(src_url)
            if len(data) != blob["size"]:
                raise RuntimeError("size mismatch (%d != %d)" % (len(data), blob["size"]))
            if git_blob_sha1(data) != blob["sha"]:
                raise RuntimeError("git blob SHA1 mismatch")
            if name.endswith(".fwd"):
                group = json.loads(data.decode("utf-8"))
                group["icon"] = rewrite_group_url(group.get("icon", ""))
                for w in group.get("widgets", []):
                    if not w.get("url"):
                        continue
                    m = re.search(r"/widgets/([^/]+\.js)$", w["url"])
                    if m:
                        meta_map["widgets/" + m.group(1)] = w
                    w["url"] = rewrite_group_url(w["url"])
                data = (json.dumps(group, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
            elif not data:
                raise RuntimeError("empty file")
        except Exception as err:  # noqa: BLE001
            failures.append((name, str(err)))
            print("FAIL %s: %s (keeping existing copy)" % (name, err))
            sig[name] = old_config_sig.get(name, "")
            continue
        dest = ROOT / name
        if not dest.exists() or dest.read_bytes() != data:
            dest.write_bytes(data)
            changed.append(name)
            print("OK   %s updated" % name)
        sig[name] = hashlib.sha256(data).hexdigest()
    return meta_map, sig, changed, failures


def sanity_check(data):
    if len(data) < 100:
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
    if source.get("meta_version"):
        return source["meta_version"]
    text = data[:32768].decode("utf-8", "ignore")
    if source["key"].startswith("fw-"):
        # Bundled widgets put WidgetMetadata anywhere in the generated file.
        meta = re.search(r"WidgetMetadata\s*=\s*\{", text)
        if meta:
            seg = text[meta.start():meta.start() + 3000]
            m = re.search(r'version\s*:\s*"([^"]+)"', seg)
            if m:
                return m.group(1)
    head = text[:2048]
    m = re.search(r'"version"\s*:\s*"([^"]+)"', head)
    if m:
        return m.group(1)
    m = re.search(r'version\s*:\s*"([^"]+)"', head)
    return m.group(1) if m else ""


def extract_title(source, data):
    if not source["key"].startswith("fw-"):
        return source["title"]
    text = data[:32768].decode("utf-8", "ignore")
    meta = re.search(r"WidgetMetadata\s*=\s*\{", text)
    if meta:
        seg = text[meta.start():meta.start() + 3000]
        m = re.search(r'title\s*:\s*"([^"]+)"', seg)
        if m:
            return m.group(1)
    return source["title"]


def load_old_manifest():
    path = ROOT / "manifest.json"
    if path.exists():
        try:
            return json.loads(path.read_text("utf-8"))
        except Exception:  # noqa: BLE001
            return {}
    return {}


def sync_one(src, old_entries):
    """Fetch and verify one source; return (entry, failure, changed_key)."""
    dest = ROOT / src["dest"]
    try:
        data, final_url = fetch(src["url"])
        problem = sanity_check(data)
        if problem:
            raise RuntimeError(problem)
        if "size" in src and len(data) != src["size"]:
            raise RuntimeError("size mismatch (%d != %d)" % (len(data), src["size"]))
        if "git_sha" in src and git_blob_sha1(data) != src["git_sha"]:
            raise RuntimeError("git blob SHA1 mismatch")
    except Exception as err:  # noqa: BLE001
        return (old_entries.get(src["key"]), (src["key"], str(err)), None)

    digest = hashlib.sha256(data).hexdigest()
    version = extract_version(src, data, final_url)
    title = extract_title(src, data)
    entry = {
        "key": src["key"],
        "title": title,
        "author": src["author"],
        "version": version,
        "upstream": src["upstream"],
        "source_url": src["url"],
        "path": src["dest"],
        "raw_url": "%s/%s" % (RAW_BASE, src["dest"]),
        "sha256": digest,
        "size": len(data),
    }
    if dest.exists() and hashlib.sha256(dest.read_bytes()).hexdigest() == digest:
        return (entry, None, "")
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_name(dest.name + ".tmp")
    tmp.write_bytes(data)
    tmp.replace(dest)
    return (entry, None, src["key"])


def main():
    old_doc = load_old_manifest()
    old = {e["key"]: e for e in old_doc.get("modules", [])}
    blobs = fetch_fw_tree()
    meta_map, config_sig, config_changed, config_failures = sync_fw_configs(
        blobs, old_doc.get("fw_configs", {})
    )
    sources = SOURCES + build_fw_sources(blobs, old, meta_map)
    entries = []
    failures = list(config_failures)
    changed = list(config_changed)

    for key, err in config_failures:
        print("FAIL %s: %s (keeping existing copy)" % (key, err))

    with ThreadPoolExecutor(max_workers=3) as pool:
        for entry, failure, updated in pool.map(lambda s: sync_one(s, old), sources):
            if failure:
                failures.append(failure)
                print("FAIL %s: %s (keeping existing copy)" % failure)
                if entry:
                    entries.append(entry)
                continue
            entries.append(entry)
            if updated:
                changed.append(updated)
                print("OK   %s updated (%d bytes)" % (updated, entry["size"]))
            else:
                print("OK   %s unchanged" % entry["key"])

    if len(failures) == len(sources) + len(FW_GROUP_FILES) + 1:
        print("All sources failed; nothing written.")
        return 1

    # Rewrite generated files only when the module set actually changed,
    # so a no-change run produces no commit.
    old_sig = {k: (v.get("sha256"), v.get("version"), v.get("title")) for k, v in old.items()}
    new_sig = {e["key"]: (e["sha256"], e["version"], e["title"]) for e in entries}
    if (old_sig == new_sig and not failures
            and old_doc.get("fw_configs", {}) == config_sig):
        print("No changes; manifest/report/collection left as-is.")
        return 0

    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%MZ")
    manifest = {"generated_at": now, "modules": entries, "fw_configs": config_sig}
    (ROOT / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", "utf-8"
    )

    by_key = {e["key"]: e for e in entries}
    collection = {
        "name": "rex_module_sub",
        "title": "Rex 模块订阅",
        "description": "虎牙直播 + baranwang 通用弹幕/榜单/音乐模块，每 12 小时同步上游",
        "icon": FW_ICON_URL,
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
            for src in sources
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
    if config_changed:
        lines += ["", "分组配置更新：", ""]
        lines += ["- `%s`" % name for name in config_changed]
    if failures:
        lines += ["", "失败明细：", ""]
        lines += ["- `%s`：%s" % (k, msg) for k, msg in failures]
    (ROOT / "report.md").write_text("\n".join(lines) + "\n", "utf-8")

    print("Wrote manifest.json, rex_module_sub.rex, report.md")
    return 0


if __name__ == "__main__":
    sys.exit(main())
