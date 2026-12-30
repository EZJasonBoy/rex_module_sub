let e = "nj-lizhi/song", t = "main", i = "audio/cover.png", r = `https://api.github.com/repos/${e}/git/trees/${t}?recursive=1`, n = `https://raw.githubusercontent.com/${e}/${t}/`, l = {
    testingcf: `https://testingcf.jsdelivr.net/gh/${e}@${t}/`,
    jsdelivr: `https://cdn.jsdelivr.net/gh/${e}@${t}/`,
    fastly: `https://fastly.jsdelivr.net/gh/${e}@${t}/`,
    raw: n
}, a = /\.(mp3|flac|wav)$/i, o = /^audio\/[^/]+\/[^/]+$/, u = /^audio\/([^/]+)\/cover\.png$/i, s = "lizhi:song:", d = "lizhi:album:", c = "lizhi:playlist:", f = "lizhi:radio:";
function p(e) {
    return e.split("/").map((e)=>{
        try {
            return decodeURIComponent(e);
        } catch (t) {
            return e;
        }
    }).join("/");
}
function g(e) {
    return l[e] || l.testingcf;
}
function m(e, t, i = 0) {
    let r = "raw" === t || i > 20971520 ? n : g(t);
    return `${r}${e.split("/").map(encodeURIComponent).join("/")}`;
}
function h(e) {
    return `${c}${e}`;
}
function y(e) {
    for(var t = 1; t < arguments.length; t++){
        var i = null != arguments[t] ? arguments[t] : {}, r = Object.keys(i);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(i).filter(function(e) {
            return Object.getOwnPropertyDescriptor(i, e).enumerable;
        }))), r.forEach(function(t) {
            var r;
            r = i[t], t in e ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = r;
        });
    }
    return e;
}
let v = "lizhi:config", b = "lizhi:catalog", $ = "lizhi:recent", w = "lizhi:radioQueue", k = {
    language: "zh-CN",
    cdnMirror: "testingcf",
    playerType: "auto"
};
function j(e) {
    try {
        let t = Widget.storage.get(e);
        if (null == t) return null;
        if ("string" == typeof t) try {
            return JSON.parse(t);
        } catch (e) {}
        return t;
    } catch (e) {
        return null;
    }
}
function A(e, t) {
    try {
        Widget.storage.set(e, t);
    } catch (e) {}
}
function P(e) {
    return "testingcf" === e || "jsdelivr" === e || "fastly" === e || "raw" === e ? e : "testingcf";
}
function M(e) {
    return "system" === e || "app" === e || "auto" === e ? e : "auto";
}
function W() {
    let e = j(v);
    return e && "object" == typeof e ? {
        language: "string" == typeof e.language && e.language ? e.language : k.language,
        cdnMirror: P(e.cdnMirror),
        playerType: M(e.playerType)
    } : y({}, k);
}
function z(e) {
    let t = W();
    if (!e) return t;
    let i = {
        language: "string" == typeof e.language && e.language.trim() ? e.language.trim() : t.language,
        cdnMirror: void 0 !== e.cdnMirror ? P(e.cdnMirror) : t.cdnMirror,
        playerType: void 0 !== e.playerType ? M(e.playerType) : t.playerType
    };
    return A(v, i), i;
}
function D() {
    let e = j($);
    return Array.isArray(e) ? e.filter((e)=>"string" == typeof e && e.length > 0) : [];
}
function O(e, t, i, r, n, l, a) {
    try {
        var o = e[l](a), u = o.value;
    } catch (e) {
        i(e);
        return;
    }
    o.done ? t(u) : Promise.resolve(u).then(r, n);
}
function T(e) {
    return function() {
        var t = this, i = arguments;
        return new Promise(function(r, n) {
            var l = e.apply(t, i);
            function a(e) {
                O(l, r, n, a, o, "next", e);
            }
            function o(e) {
                O(l, r, n, a, o, "throw", e);
            }
            a(void 0);
        });
    };
}
let S = null;
function x(e, t) {
    let i = e.match(/\d+|\D+/g) || [], r = t.match(/\d+|\D+/g) || [], n = Math.min(i.length, r.length);
    for(let e = 0; e < n; e++){
        let t = i[e], n = r[e];
        if (t !== n) {
            if (/^\d/.test(t) && /^\d/.test(n)) return Number(t) - Number(n) || t.length - n.length;
            return t < n ? -1 : 1;
        }
    }
    return i.length - r.length;
}
function I(e) {
    let t = e >>> 0;
    return ()=>{
        let e = t = t + 0x6d2b79f5 >>> 0;
        return e = Math.imul(e ^ e >>> 15, 1 | e), (((e ^= e + Math.imul(e ^ e >>> 7, 61 | e)) ^ e >>> 14) >>> 0) / 4294967296;
    };
}
function N(e, t = Math.random) {
    let i = [
        ...e
    ];
    for(let e = i.length - 1; e > 0; e--){
        let r = Math.floor(t() * (e + 1));
        [i[e], i[r]] = [
            i[r],
            i[e]
        ];
    }
    return i;
}
function R(e = new Date()) {
    return 10000 * e.getFullYear() + (e.getMonth() + 1) * 100 + e.getDate();
}
function F(e) {
    return (e || "").toLowerCase().replace(/\s+/g, "");
}
function C(e) {
    return e.some((e)=>!e.size);
}
function E(e, t) {
    let r = t && t.length > 0 ? new Set(t) : null, n = new Map(), l = new Map();
    for (let { path: t, size: u } of e){
        if (!o.test(t)) continue;
        let e = function(e) {
            let t = a.exec(e);
            if (!(null == t ? void 0 : t[1])) return null;
            let i = t[1].toLowerCase();
            return "mp3" === i || "flac" === i || "wav" === i ? i : null;
        }(t);
        if (!e) continue;
        let s = t.split("/"), d = s[1], c = s[2];
        if (!d || !c) continue;
        let f = null === r || r.has(d) ? `audio/${d}/cover.png` : i, p = l.get(d);
        p || (p = {
            id: d,
            name: d,
            coverPath: f,
            ids: []
        }, l.set(d, p)), n.has(t) || (n.set(t, {
            id: t,
            name: c.replace(a, ""),
            ext: e,
            folder: d,
            size: u,
            coverPath: p.coverPath
        }), p.ids.push(t));
    }
    for (let e of l.values())e.ids.sort((e, t)=>{
        var i, r;
        return x((null == (i = n.get(e)) ? void 0 : i.name) || e, (null == (r = n.get(t)) ? void 0 : r.name) || t);
    });
    let u = Array.from(l.keys()).sort(x), s = u.flatMap((e)=>{
        var t;
        return (null == (t = l.get(e)) ? void 0 : t.ids) || [];
    });
    return {
        tracks: n,
        albums: l,
        albumOrder: u,
        allTrackIds: s
    };
}
function U() {
    return T(function*() {
        return function(e) {
            let t = e && "object" == typeof e && Array.isArray(e.tree) ? e.tree : null;
            if (!t) throw Error("invalid GitHub tree response");
            let i = new Set(), r = [], n = new Set();
            for (let e of t){
                if ((null == e ? void 0 : e.type) !== "blob" || "string" != typeof e.path) continue;
                let t = u.exec(e.path);
                if (null == t ? void 0 : t[1]) {
                    n.add(t[1]);
                    continue;
                }
                if (!o.test(e.path) || !a.test(e.path) || i.has(e.path)) continue;
                i.add(e.path);
                let l = "number" == typeof e.size && Number.isFinite(e.size) && e.size > 0 ? e.size : 0;
                r.push({
                    path: e.path,
                    size: l
                });
            }
            if (!r.length) throw Error("empty GitHub tree");
            return {
                files: r,
                coverFolders: Array.from(n)
            };
        }((yield Widget.http.request({
            url: r,
            method: "GET",
            headers: {
                accept: "application/vnd.github+json"
            },
            timeout: 20
        })).data);
    })();
}
function B(e, t, i) {
    return i - e < (t ? 3600000 : 86400000);
}
function H(t) {
    return T(function*(t, i = Date.now()) {
        if (S && B(S.time, S.partial, i)) return S.catalog;
        let r = function() {
            let e = j(b);
            if (!e || "object" != typeof e || "number" != typeof e.time || !Array.isArray(e.files)) return null;
            let t = e.files.filter((e)=>!!e && "object" == typeof e && "string" == typeof e.path && "number" == typeof e.size && Number.isFinite(e.size));
            if (!t.length) return null;
            let i = Array.isArray(e.coverFolders) ? e.coverFolders.filter((e)=>"string" == typeof e && e.length > 0) : void 0;
            return y({
                time: e.time,
                files: t
            }, i ? {
                coverFolders: i
            } : {});
        }();
        if (r && B(r.time, C(r.files), i)) {
            let e = E(r.files, r.coverFolders);
            return S = {
                time: r.time,
                partial: C(r.files),
                catalog: e
            }, e;
        }
        let n = null;
        for (let i of [
            U,
            ()=>{
                var i;
                return i = t.cdnMirror, T(function*() {
                    let t, r = new Set();
                    for (let l of [
                        i,
                        "testingcf",
                        "jsdelivr",
                        "raw"
                    ]){
                        let i = g(l);
                        if (!r.has(i)) {
                            r.add(i);
                            try {
                                var n;
                                let t = yield Widget.http.request({
                                    url: `${i}audio/list-v2.js`,
                                    method: "GET",
                                    decodable: !1,
                                    timeout: 20
                                });
                                return function(t) {
                                    if ("string" != typeof t || !t.trim()) throw Error("empty list-v2.js");
                                    let i = [
                                        `${e}@main/`,
                                        `${e}/main/`
                                    ], r = new Set(), n = [], l = new Set(), s = /url:\s*["']([^"']+)["']/g;
                                    for(let e = s.exec(t); e; e = s.exec(t)){
                                        let t = e[1].replace(/[?#].*$/, ""), l = "";
                                        for (let e of i){
                                            let i = t.indexOf(e);
                                            if (i >= 0) {
                                                l = p(t.slice(i + e.length));
                                                break;
                                            }
                                        }
                                        !l || !o.test(l) || !a.test(l) || r.has(l) || (r.add(l), n.push({
                                            path: l,
                                            size: 0
                                        }));
                                    }
                                    let d = /cover:\s*["']([^"']+)["']/g;
                                    for(let e = d.exec(t); e; e = d.exec(t)){
                                        let t = e[1].replace(/[?#].*$/, "");
                                        for (let e of i){
                                            let i = t.indexOf(e);
                                            if (i >= 0) {
                                                let r = p(t.slice(i + e.length)), n = u.exec(r);
                                                (null == n ? void 0 : n[1]) && l.add(n[1]);
                                                break;
                                            }
                                        }
                                    }
                                    if (!n.length) throw Error("empty list-v2.js");
                                    return {
                                        files: n,
                                        coverFolders: Array.from(l)
                                    };
                                }("string" == typeof t.data ? t.data : String(null != (n = t.data) ? n : ""));
                            } catch (e) {
                                t = e;
                            }
                        }
                    }
                    throw t instanceof Error ? t : Error("failed to load list-v2.js");
                })();
            }
        ])try {
            n = yield i();
            break;
        } catch (e) {
            console.warn("catalog loader failed:", e instanceof Error ? e.message : String(e));
        }
        if (!n) {
            if (S) return S.catalog;
            if (r) {
                let e = E(r.files, r.coverFolders);
                return S = {
                    time: r.time,
                    partial: C(r.files),
                    catalog: e
                }, e;
            }
            throw Error(Widget.i18n("无法加载歌曲列表"));
        }
        A(b, {
            time: i,
            files: n.files,
            coverFolders: n.coverFolders
        });
        let l = E(n.files, n.coverFolders);
        return S = {
            time: i,
            partial: C(n.files),
            catalog: l
        }, l;
    }).apply(this, arguments);
}
function L(e, t, i, r, n, l, a) {
    try {
        var o = e[l](a), u = o.value;
    } catch (e) {
        i(e);
        return;
    }
    o.done ? t(u) : Promise.resolve(u).then(r, n);
}
function G(e) {
    return function() {
        var t = this, i = arguments;
        return new Promise(function(r, n) {
            var l = e.apply(t, i);
            function a(e) {
                L(l, r, n, a, o, "next", e);
            }
            function o(e) {
                L(l, r, n, a, o, "throw", e);
            }
            a(void 0);
        });
    };
}
function Z(e) {
    for(var t = 1; t < arguments.length; t++){
        var i = null != arguments[t] ? arguments[t] : {}, r = Object.keys(i);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(i).filter(function(e) {
            return Object.getOwnPropertyDescriptor(i, e).enumerable;
        }))), r.forEach(function(t) {
            var r;
            r = i[t], t in e ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = r;
        });
    }
    return e;
}
function q(e, t) {
    let i, r = Number(e.offset);
    return void 0 !== e.offset && "" !== e.offset && Number.isFinite(r) && r >= 0 ? Math.floor(r) : ((Number.isFinite(i = Number(e.page)) && i >= 1 ? Math.floor(i) : 1) - 1) * t;
}
function J(e, t, i = 30) {
    let r = q(t, i);
    return e.slice(r, r + i);
}
function K(e) {
    return m(i, e.cdnMirror);
}
function Q(e) {
    return {
        id: "lizhi",
        title: Widget.i18n("李志"),
        avatar: K(e),
        role: Widget.i18n("歌手")
    };
}
function V(e, t) {
    let i = K(e);
    return Z({
        id: "lizhi",
        type: "person",
        mediaType: "person",
        title: Widget.i18n("李志"),
        avatar: i,
        posterPath: i,
        coverUrl: i
    }, t ? {
        description: t
    } : {});
}
function Y(e, t) {
    var i;
    let r = Q(t), n = m(e.coverPath, t.cdnMirror);
    return {
        id: e.id,
        type: "url",
        mediaType: "album",
        link: (i = e.id, `${d}${i}`),
        title: e.name,
        subtitle: `${r.title} · ${e.ids.length} ${Widget.i18n("首")}`,
        posterPath: n,
        coverUrl: n,
        peoples: [
            r
        ]
    };
}
function X(e, t, i, r) {
    let n = [];
    for (let l of t){
        let t = e.tracks.get(l);
        t && n.push(function(e, t, i = {}) {
            var r;
            let n = Q(t), l = m(e.coverPath, t.cdnMirror), a = !1 === i.includeAlbumInSubtitle ? n.title : `${n.title} · ${e.folder}`;
            return {
                id: e.id,
                type: "url",
                mediaType: "song",
                link: (r = e.id, `${s}${r}`),
                title: e.name,
                subtitle: a,
                posterPath: l,
                coverUrl: l,
                peoples: [
                    n
                ]
            };
        }(t, i, r));
    }
    return n;
}
function _(e, t) {
    let i = [];
    for (let r of e.albumOrder){
        let n = e.albums.get(r);
        n && i.push(Y(n, t));
    }
    return i;
}
function ee(e, t = new Date()) {
    return N(e.allTrackIds, I(R(t))).slice(0, 30);
}
function et(e, t, i, r, n, l, a) {
    try {
        var o = e[l](a), u = o.value;
    } catch (e) {
        i(e);
        return;
    }
    o.done ? t(u) : Promise.resolve(u).then(r, n);
}
function ei(e) {
    return function() {
        var t = this, i = arguments;
        return new Promise(function(r, n) {
            var l = e.apply(t, i);
            function a(e) {
                et(l, r, n, a, o, "next", e);
            }
            function o(e) {
                et(l, r, n, a, o, "throw", e);
            }
            a(void 0);
        });
    };
}
WidgetMetadata = {
    id: "baranwang.music.lizhi",
    title: "李志",
    description: "李志音乐插件，收录 nj-lizhi/song 公开仓库的专辑与现场，支持每日推荐、专辑浏览、全部歌曲、随机电台、歌手主页、最近播放与搜索",
    author: "Baran",
    version: "0.2.0",
    site: "https://github.com/baranwang/rex-widget/tree/main/apps/lizhi",
    requiredVersion: "0.0.7",
    contentType: "music",
    continuousPlay: !0,
    iconurl: "https://avatars.githubusercontent.com/u/84661866",
    detailCacheDuration: 60,
    i18n: {
        en: {
            李志: "Li Zhi",
            "李志 (测试)": "Li Zhi (Dev)",
            "李志音乐插件，收录 nj-lizhi/song 公开仓库的专辑与现场，支持每日推荐、专辑浏览、全部歌曲、随机电台、歌手主页、最近播放与搜索": "Li Zhi music plugin powered by nj-lizhi/song, supporting Daily Picks, Albums, All Songs, Shuffle Radio, Artist Profile, Recently Played, and Search",
            语言: "Language",
            "CDN 线路": "CDN Mirror",
            "用于加载封面与 20 MB 以内的音频；超过 20 MB 的大文件将自动切换至 GitHub Raw": "Used for covers and audio files up to 20 MB; larger files automatically fall back to GitHub Raw",
            "testingcf.jsdelivr.net（默认）": "testingcf.jsdelivr.net (Default)",
            "GitHub Raw（直连）": "GitHub Raw (Direct)",
            播放器偏好: "Player Preference",
            "自动（FLAC 优先软解）": "Auto (App Decoder for FLAC)",
            "系统播放器 (system)": "System Player (system)",
            "软件解码 (app)": "App Decoder (app)",
            首页推荐: "Home",
            每日随机推荐与精选专辑: "Daily picks and curated albums",
            筛选: "Filter",
            全部: "All",
            今日推荐: "Today's Picks",
            全部专辑: "All Albums",
            最近播放: "Recently Played",
            页码: "Page",
            专辑: "Albums",
            全部专辑与现场录音: "All studio albums and live recordings",
            排序: "Sort",
            默认排序: "Default",
            曲目数优先: "Most Tracks",
            每日随机: "Daily Shuffle",
            全部歌曲: "All Songs",
            完整曲库浏览与播放: "Browse and play the full catalog",
            按专辑排序: "By Album",
            按歌名排序: "By Title",
            电台: "Radio",
            随机连播与每日电台: "Shuffle station and daily radio",
            "电台 ID": "Radio ID",
            分区: "Section",
            歌曲: "Songs",
            歌手: "Artists",
            偏移量: "Offset",
            李志主页与全部作品: "Artist profile and discography",
            "歌手 ID": "Artist ID",
            歌手分区: "Artist Section",
            资料: "Profile",
            相似歌手: "Similar Artists",
            本机收听历史记录: "Local listening history on this device",
            搜索: "Search",
            "搜索李志的歌曲、专辑与歌手": "Search songs, albums, and artist",
            结果类型: "Result Type",
            "全部（音乐混合）": "All (Mixed Music)",
            今天听李志: "Today's Li Zhi",
            "随机挑选，每天更新": "Picked at random, new every day",
            "每日随机挑选 30 首李志曲目，每天更新": "30 songs picked at random, refreshed every day",
            随机播放: "Shuffle All",
            "全部歌曲，随机顺序": "Every song in the collection, in random order",
            首: "songs",
            张专辑: "albums",
            "收录 nj-lizhi/song 公开仓库的李志专辑与现场": "Studio albums and live recordings of Li Zhi collected in nj-lizhi/song",
            无法加载歌曲列表: "Could not load the song list",
            无法识别的详情链接: "Unrecognized detail link",
            未找到歌曲: "Song not found",
            未找到专辑: "Album not found",
            未找到歌单: "Playlist not found"
        },
        "zh-Hant": {
            "李志 (测试)": "李志 (測試)",
            "李志音乐插件，收录 nj-lizhi/song 公开仓库的专辑与现场，支持每日推荐、专辑浏览、全部歌曲、随机电台、歌手主页、最近播放与搜索": "李志音樂插件，收錄 nj-lizhi/song 公開倉庫的專輯與現場，支援每日推薦、專輯瀏覽、全部歌曲、隨機電台、歌手主頁、最近播放與搜尋",
            语言: "語言",
            "CDN 线路": "CDN 線路",
            "用于加载封面与 20 MB 以内的音频；超过 20 MB 的大文件将自动切换至 GitHub Raw": "用於載入封面與 20 MB 以內的音訊；超過 20 MB 的大檔案將自動切換至 GitHub Raw",
            "testingcf.jsdelivr.net（默认）": "testingcf.jsdelivr.net（預設）",
            "GitHub Raw（直连）": "GitHub Raw（直連）",
            播放器偏好: "播放器偏好",
            "自动（FLAC 优先软解）": "自動（FLAC 優先軟解）",
            "系统播放器 (system)": "系統播放器 (system)",
            "软件解码 (app)": "軟體解碼 (app)",
            首页推荐: "首頁推薦",
            每日随机推荐与精选专辑: "每日隨機推薦與精選專輯",
            筛选: "篩選",
            全部: "全部",
            今日推荐: "今日推薦",
            全部专辑: "全部專輯",
            最近播放: "最近播放",
            页码: "頁碼",
            专辑: "專輯",
            全部专辑与现场录音: "全部專輯與現場錄音",
            排序: "排序",
            默认排序: "預設排序",
            曲目数优先: "曲目數優先",
            每日随机: "每日隨機",
            全部歌曲: "全部歌曲",
            完整曲库浏览与播放: "完整曲庫瀏覽與播放",
            按专辑排序: "按專輯排序",
            按歌名排序: "按歌名排序",
            电台: "電台",
            随机连播与每日电台: "隨機連播與每日電台",
            "电台 ID": "電台 ID",
            分区: "分區",
            歌曲: "歌曲",
            歌手: "歌手",
            偏移量: "偏移量",
            李志主页与全部作品: "李志主頁與全部作品",
            "歌手 ID": "歌手 ID",
            歌手分区: "歌手分區",
            资料: "資料",
            相似歌手: "相似歌手",
            本机收听历史记录: "本機收聽歷史紀錄",
            搜索: "搜尋",
            "搜索李志的歌曲、专辑与歌手": "搜尋李志的歌曲、專輯與歌手",
            结果类型: "結果類型",
            "全部（音乐混合）": "全部（音樂混合）",
            今天听李志: "今天聽李志",
            "随机挑选，每天更新": "隨機挑選，每天更新",
            "每日随机挑选 30 首李志曲目，每天更新": "每日隨機挑選 30 首李志曲目，每天更新",
            随机播放: "隨機播放",
            "全部歌曲，随机顺序": "全部歌曲，隨機順序",
            首: "首",
            张专辑: "張專輯",
            "收录 nj-lizhi/song 公开仓库的李志专辑与现场": "收錄 nj-lizhi/song 公開倉庫的李志專輯與現場",
            无法加载歌曲列表: "無法載入歌曲列表",
            无法识别的详情链接: "無法識別的詳情連結",
            未找到歌曲: "找不到歌曲",
            未找到专辑: "找不到專輯",
            未找到歌单: "找不到歌單"
        }
    },
    globalParams: [
        {
            name: "language",
            title: "语言",
            type: "language"
        },
        {
            name: "cdnMirror",
            title: "CDN 线路",
            description: "用于加载封面与 20 MB 以内的音频；超过 20 MB 的大文件将自动切换至 GitHub Raw",
            type: "enumeration",
            value: "testingcf",
            enumOptions: [
                {
                    title: "testingcf.jsdelivr.net（默认）",
                    value: "testingcf"
                },
                {
                    title: "cdn.jsdelivr.net",
                    value: "jsdelivr"
                },
                {
                    title: "fastly.jsdelivr.net",
                    value: "fastly"
                },
                {
                    title: "GitHub Raw（直连）",
                    value: "raw"
                }
            ]
        },
        {
            name: "playerType",
            title: "播放器偏好",
            type: "enumeration",
            value: "auto",
            enumOptions: [
                {
                    title: "自动（FLAC 优先软解）",
                    value: "auto"
                },
                {
                    title: "系统播放器 (system)",
                    value: "system"
                },
                {
                    title: "软件解码 (app)",
                    value: "app"
                }
            ]
        }
    ],
    modules: [
        {
            id: "home",
            title: "首页推荐",
            subtitle: "每日随机推荐与精选专辑",
            type: "video",
            functionName: "loadHome",
            cacheDuration: 600,
            params: [
                {
                    name: "filter",
                    title: "筛选",
                    type: "enumeration",
                    value: "all",
                    enumOptions: [
                        {
                            title: "全部",
                            value: "all"
                        },
                        {
                            title: "今日推荐",
                            value: "picks"
                        },
                        {
                            title: "全部专辑",
                            value: "albums"
                        },
                        {
                            title: "最近播放",
                            value: "recent"
                        }
                    ]
                },
                {
                    name: "page",
                    title: "页码",
                    type: "page"
                }
            ]
        },
        {
            id: "albums",
            title: "专辑",
            subtitle: "全部专辑与现场录音",
            type: "video",
            functionName: "loadAlbums",
            cacheDuration: 3600,
            params: [
                {
                    name: "sort",
                    title: "排序",
                    type: "enumeration",
                    value: "default",
                    enumOptions: [
                        {
                            title: "默认排序",
                            value: "default"
                        },
                        {
                            title: "曲目数优先",
                            value: "tracks"
                        },
                        {
                            title: "每日随机",
                            value: "daily"
                        }
                    ]
                },
                {
                    name: "page",
                    title: "页码",
                    type: "page"
                }
            ]
        },
        {
            id: "allSongs",
            title: "全部歌曲",
            subtitle: "完整曲库浏览与播放",
            type: "video",
            functionName: "loadAllSongs",
            cacheDuration: 3600,
            params: [
                {
                    name: "sort",
                    title: "排序",
                    type: "enumeration",
                    value: "album",
                    enumOptions: [
                        {
                            title: "按专辑排序",
                            value: "album"
                        },
                        {
                            title: "按歌名排序",
                            value: "title"
                        },
                        {
                            title: "每日随机",
                            value: "daily"
                        }
                    ]
                },
                {
                    name: "page",
                    title: "页码",
                    type: "page"
                }
            ]
        },
        {
            id: "musicRadios",
            title: "电台",
            subtitle: "随机连播与每日电台",
            type: "video",
            functionName: "loadRadios",
            cacheDuration: 60,
            params: [
                {
                    name: "radioId",
                    title: "电台 ID",
                    type: "input"
                },
                {
                    name: "section",
                    title: "分区",
                    type: "enumeration",
                    enumOptions: [
                        {
                            title: "歌曲",
                            value: "songs"
                        },
                        {
                            title: "专辑",
                            value: "albums"
                        },
                        {
                            title: "歌手",
                            value: "artists"
                        }
                    ]
                },
                {
                    name: "page",
                    title: "页码",
                    type: "page"
                },
                {
                    name: "offset",
                    title: "偏移量",
                    type: "offset"
                }
            ]
        },
        {
            id: "musicArtists",
            title: "歌手",
            subtitle: "李志主页与全部作品",
            type: "person",
            functionName: "loadArtists",
            cacheDuration: 3600,
            params: [
                {
                    name: "peopleId",
                    title: "歌手 ID",
                    type: "input"
                },
                {
                    name: "section",
                    title: "歌手分区",
                    type: "enumeration",
                    enumOptions: [
                        {
                            title: "歌曲",
                            value: "songs"
                        },
                        {
                            title: "专辑",
                            value: "albums"
                        },
                        {
                            title: "资料",
                            value: "profile"
                        },
                        {
                            title: "相似歌手",
                            value: "artists"
                        }
                    ]
                },
                {
                    name: "page",
                    title: "页码",
                    type: "page"
                },
                {
                    name: "offset",
                    title: "偏移量",
                    type: "offset"
                }
            ]
        },
        {
            id: "recent",
            title: "最近播放",
            subtitle: "本机收听历史记录",
            type: "video",
            functionName: "loadRecent",
            cacheDuration: 5,
            params: [
                {
                    name: "page",
                    title: "页码",
                    type: "page"
                }
            ]
        }
    ],
    search: {
        id: "search",
        title: "搜索",
        subtitle: "搜索李志的歌曲、专辑与歌手",
        functionName: "search",
        params: [
            {
                name: "kind",
                title: "结果类型",
                type: "enumeration",
                value: "all",
                enumOptions: [
                    {
                        title: "全部（音乐混合）",
                        value: "all"
                    },
                    {
                        title: "歌曲",
                        value: "songs"
                    },
                    {
                        title: "专辑",
                        value: "albums"
                    },
                    {
                        title: "歌手",
                        value: "artists"
                    }
                ]
            },
            {
                name: "page",
                title: "页码",
                type: "page"
            }
        ]
    }
}, loadHome = (e)=>ei(function*() {
        return G(function*() {
            var t, i, r, n, l;
            let a, o = z(e), u = yield H(o), s = e.filter || "all";
            return "picks" === s ? J(X(u, ee(u), o), e) : "albums" === s ? J(_(u, o), e) : "recent" === s ? J(X(u, D(), o), e) : J([
                (a = Math.min(30, u.allTrackIds.length), t = "today", i = Widget.i18n("今天听李志"), r = `${Widget.i18n("随机挑选，每天更新")} · ${a} ${Widget.i18n("首")}`, n = K(o), l = Widget.i18n("每日随机挑选 30 首李志曲目，每天更新"), Z({
                    id: t,
                    type: "url",
                    mediaType: "playlist",
                    link: h(t),
                    title: i,
                    subtitle: r,
                    posterPath: n,
                    coverUrl: n
                }, l ? {
                    description: l
                } : {})),
                ...X(u, ee(u), o),
                ..._(u, o)
            ], e);
        })();
    })(), loadAlbums = (e)=>ei(function*() {
        return G(function*() {
            let t = z(e), i = yield H(t), r = e.sort || "default", n = [
                ...i.albumOrder
            ];
            return "tracks" === r ? n.sort((e, t)=>{
                var r, n;
                let l = ((null == (r = i.albums.get(t)) ? void 0 : r.ids.length) || 0) - ((null == (n = i.albums.get(e)) ? void 0 : n.ids.length) || 0);
                return 0 !== l ? l : x(e, t);
            }) : "daily" === r && (n = N(n, I(R() + 7))), J(n.map((e)=>i.albums.get(e)).filter((e)=>!!e).map((e)=>Y(e, t)), e);
        })();
    })(), loadAllSongs = (e)=>ei(function*() {
        return G(function*() {
            let t = z(e), i = yield H(t), r = e.sort || "album", n = [
                ...i.allTrackIds
            ];
            return "title" === r ? n.sort((e, t)=>{
                let r = i.tracks.get(e), n = i.tracks.get(t), l = x((null == r ? void 0 : r.name) || e, (null == n ? void 0 : n.name) || t);
                return 0 !== l ? l : x((null == r ? void 0 : r.folder) || "", (null == n ? void 0 : n.folder) || "");
            }) : "daily" === r && (n = N(n, I(R()))), J(X(i, n, t), e);
        })();
    })(), loadRadios = (e)=>ei(function*() {
        return G(function*() {
            let t, i = z(e), r = yield H(i), n = (e.radioId || "").trim();
            if (!n) {
                let t = K(i);
                return J([
                    {
                        id: "all",
                        type: "url",
                        mediaType: "radio",
                        link: `${f}all`,
                        title: Widget.i18n("随机播放"),
                        subtitle: Widget.i18n("全部歌曲，随机顺序"),
                        description: Widget.i18n("全部歌曲，随机顺序"),
                        posterPath: t,
                        coverUrl: t
                    },
                    {
                        id: "today",
                        type: "url",
                        mediaType: "radio",
                        link: `${f}today`,
                        title: Widget.i18n("今天听李志"),
                        subtitle: Widget.i18n("随机挑选，每天更新"),
                        description: Widget.i18n("每日随机挑选 30 首李志曲目，每天更新"),
                        posterPath: t,
                        coverUrl: t
                    }
                ], e, 20);
            }
            let l = n.startsWith(f) ? n.slice(f.length) : n, a = e.section || "songs";
            if ("all" === l) {
                let i, n = q(e, 20), l = (!Array.isArray(i = j(w)) ? [] : i.filter((e)=>"string" == typeof e && e.length > 0)).filter((e)=>r.tracks.has(e));
                0 !== n && l.length ? t = l : A(w, (t = N(r.allTrackIds)).filter((e)=>"string" == typeof e && e.length > 0));
            } else {
                if ("today" !== l) return [];
                t = N(r.allTrackIds, I(R()));
            }
            if ("artists" === a) return [
                V(i)
            ];
            if ("albums" === a) {
                let n = new Set(), l = [];
                for (let e of t){
                    let t = r.tracks.get(e);
                    if (!t || n.has(t.folder)) continue;
                    n.add(t.folder);
                    let a = r.albums.get(t.folder);
                    a && l.push(Y(a, i));
                }
                return J(l, e, 20);
            }
            return J(X(r, t, i), e, 20);
        })();
    })(), loadArtists = (e)=>ei(function*() {
        return G(function*() {
            let t = z(e), i = yield H(t), r = (e.peopleId || "").trim(), n = `${i.albumOrder.length} ${Widget.i18n("张专辑")} · ${i.allTrackIds.length} ${Widget.i18n("首")}`;
            if (!r) return [
                V(t, n)
            ];
            if ("lizhi" !== r) return [];
            if ("profile" === e.section) return [
                V(t, `${Widget.i18n("收录 nj-lizhi/song 公开仓库的李志专辑与现场")} · ${n}`)
            ];
            if ("artists" === e.section) return [];
            if ("albums" === e.section) return J(_(i, t), e);
            let l = N(i.allTrackIds, I(R() + 1));
            return J(X(i, l, t), e, 20);
        })();
    })(), loadRecent = (e)=>ei(function*() {
        return G(function*() {
            let t = z(e);
            return J(X((yield H(t)), D(), t), e);
        })();
    })(), search = (e)=>ei(function*() {
        return G(function*() {
            let t = z(e), i = F(e.keyword || "");
            if (!i) return [];
            let r = yield H(t), n = e.kind || "all", l = ()=>{
                let e = [], n = [];
                for (let t of r.allTrackIds){
                    let l = r.tracks.get(t);
                    l && (F(l.name).includes(i) ? e.push(t) : F(l.folder).includes(i) && n.push(t));
                }
                return X(r, [
                    ...e,
                    ...n
                ], t);
            }, a = ()=>{
                let e = [];
                for (let n of r.albumOrder){
                    let l = r.albums.get(n);
                    l && F(l.name).includes(i) && e.push(Y(l, t));
                }
                return e;
            }, o = ()=>[
                    "lizhi",
                    "李志",
                    "li zhi",
                    Widget.i18n("李志")
                ].some((e)=>F(e).includes(i)) ? [
                    V(t)
                ] : [];
            return "songs" === n ? J(l(), e, 50) : "albums" === n ? J(a(), e, 50) : "artists" === n ? J(o(), e, 50) : J([
                ...o(),
                ...a(),
                ...l()
            ], e, 50);
        })();
    })(), loadDetail = (i)=>ei(function*() {
        return G(function*() {
            let r = function(i) {
                let r = (i || "").trim();
                if (!r) return null;
                if (r.startsWith(s)) {
                    let e = r.slice(s.length).trim();
                    return e ? {
                        kind: "song",
                        id: e
                    } : null;
                }
                if (r.startsWith(d)) {
                    let e = r.slice(d.length).trim();
                    return e ? {
                        kind: "album",
                        id: e
                    } : null;
                }
                if (r.startsWith(c)) {
                    let e = r.slice(c.length).trim();
                    return e ? {
                        kind: "playlist",
                        id: e
                    } : null;
                }
                let n = function(i) {
                    let r = (i || "").trim().replace(/[?#].*$/, "");
                    for (let i of [
                        `https://github.com/${e}/blob/${t}/`,
                        `https://raw.githubusercontent.com/${e}/${t}/`,
                        `/${e}@${t}/`
                    ]){
                        let e = r.indexOf(i);
                        if (e < 0) continue;
                        let t = p(r.slice(e + i.length));
                        if (o.test(t) && a.test(t)) return t;
                    }
                    return null;
                }(r);
                return n ? {
                    kind: "song",
                    id: n
                } : null;
            }(i);
            if (!r) throw Error(`${Widget.i18n("无法识别的详情链接")}: ${i}`);
            let n = W(), l = yield H(n);
            return "song" === r.kind ? function(e, t, i) {
                var r, n, l, a;
                let o = e.tracks.get(t);
                if (!o) throw Error(`${Widget.i18n("未找到歌曲")}: ${t}`);
                !function(e) {
                    if (!e) return;
                    let t = D().filter((t)=>t !== e);
                    t.unshift(e), A($, t.slice(0, 50));
                }(o.id);
                let u = Q(i), d = m(o.coverPath, i.cdnMirror), c = m(o.id, i.cdnMirror, o.size), f = (r = i.playerType, n = o.ext, "system" === r || "app" === r ? r : "flac" === n.toLowerCase() ? "app" : void 0), p = !Number.isFinite(l = o.size) || l <= 0 ? "" : l >= 1048576 ? `${(l / 1048576).toFixed(1)} MB` : l >= 1024 ? `${Math.round(l / 1024)} KB` : `${Math.round(l)} B`, g = [
                    o.folder,
                    o.ext.toUpperCase(),
                    ...p ? [
                        p
                    ] : []
                ];
                return Z({
                    id: o.id,
                    type: "url",
                    mediaType: "song",
                    link: (a = o.id, `${s}${a}`),
                    title: o.name,
                    subtitle: `${u.title} · ${o.folder}`,
                    posterPath: d,
                    coverUrl: d,
                    peoples: [
                        u
                    ],
                    description: g.join(" · "),
                    videoUrl: c
                }, f ? {
                    playerType: f
                } : {});
            }(l, r.id, n) : "album" === r.kind ? function(e, t, i) {
                var r;
                let n = e.albums.get(t);
                if (!n) throw Error(`${Widget.i18n("未找到专辑")}: ${t}`);
                let l = Q(i), a = m(n.coverPath, i.cdnMirror), o = X(e, n.ids, i, {
                    includeAlbumInSubtitle: !1
                }), u = e.albumOrder.indexOf(n.id), s = (u >= 0 ? [
                    ...e.albumOrder.slice(u + 1),
                    ...e.albumOrder.slice(0, u)
                ] : e.albumOrder.filter((e)=>e !== n.id)).slice(0, 10).map((t)=>e.albums.get(t)).filter((e)=>!!e).map((e)=>Y(e, i));
                return Z({
                    id: n.id,
                    type: "url",
                    mediaType: "album",
                    link: (r = n.id, `${d}${r}`),
                    title: n.name,
                    subtitle: l.title,
                    posterPath: a,
                    coverUrl: a,
                    peoples: [
                        l
                    ],
                    description: `${l.title} · ${n.ids.length} ${Widget.i18n("首")}`,
                    tracks: o
                }, s.length ? {
                    relatedItems: s
                } : {});
            }(l, r.id, n) : function(e, t, i) {
                let r = K(i), n = Q(i);
                if ("today" === t) {
                    let t = ee(e), l = X(e, t, i);
                    return {
                        id: "today",
                        type: "url",
                        mediaType: "playlist",
                        link: h("today"),
                        title: Widget.i18n("今天听李志"),
                        subtitle: `${Widget.i18n("随机挑选，每天更新")} · ${l.length} ${Widget.i18n("首")}`,
                        posterPath: r,
                        coverUrl: r,
                        peoples: [
                            n
                        ],
                        description: Widget.i18n("每日随机挑选 30 首李志曲目，每天更新"),
                        tracks: l
                    };
                }
                if ("all" === t) {
                    let t = X(e, e.allTrackIds, i);
                    return {
                        id: "all",
                        type: "url",
                        mediaType: "playlist",
                        link: h("all"),
                        title: Widget.i18n("全部歌曲"),
                        subtitle: `${n.title} · ${t.length} ${Widget.i18n("首")}`,
                        posterPath: r,
                        coverUrl: r,
                        peoples: [
                            n
                        ],
                        description: Widget.i18n("收录 nj-lizhi/song 公开仓库的李志专辑与现场"),
                        tracks: t
                    };
                }
                if ("recent" === t) {
                    let t = X(e, D(), i);
                    return {
                        id: "recent",
                        type: "url",
                        mediaType: "playlist",
                        link: h("recent"),
                        title: Widget.i18n("最近播放"),
                        subtitle: `${n.title} · ${t.length} ${Widget.i18n("首")}`,
                        posterPath: r,
                        coverUrl: r,
                        peoples: [
                            n
                        ],
                        description: Widget.i18n("本机收听历史记录"),
                        tracks: t
                    };
                }
                throw Error(`${Widget.i18n("未找到歌单")}: ${t}`);
            }(l, r.id, n);
        })();
    })();
