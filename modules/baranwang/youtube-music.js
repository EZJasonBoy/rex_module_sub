function e(e) {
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
let t = "https://music.youtube.com", i = "https://rex-auth.baran.wang/youtube", r = `${i}/api/refresh`, n = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36", o = "Mozilla/5.0 (Macintosh; Intel Mac OS X 15_7_3) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15", l = "com.google.ios.youtube/20.10.4 (iPhone16,2; U; CPU iOS 18_3_2 like Mac OS X;)", a = {
    songs: "EgWKAQIIAWoMEA4QChADEAQQCRAF",
    albums: "EgWKAQIYAWoMEA4QChADEAQQCRAF",
    artists: "EgWKAQIgAWoMEA4QChADEAQQCRAF",
    playlists: "EgeKAQQoAEABagwQDhAKEAMQBBAJEAU="
};
function u(e) {
    let t = (e || "").trim().replace(/_/g, "-");
    if (!t) return "zh-CN";
    let i = t.toLowerCase();
    if (i.startsWith("zh")) return /(?:hant|tw|hk|mo)/.test(i) ? "zh-TW" : "zh-CN";
    let r = i.split("-")[0];
    return "ja" === r || "ko" === r || "en" === r || "es" === r || "fr" === r || "ru" === r ? r : i.startsWith("pt") ? "pt" : "en";
}
function s(e) {
    let t = function(e = new Date()) {
        let t = e.getUTCFullYear(), i = String(e.getUTCMonth() + 1).padStart(2, "0"), r = String(e.getUTCDate()).padStart(2, "0");
        return `1.${t}${i}${r}.01.00`;
    }();
    return {
        client: {
            clientName: "WEB_REMIX",
            clientVersion: t,
            hl: u(e)
        },
        headers: {
            "x-youtube-client-name": "67",
            "x-youtube-client-version": t
        }
    };
}
function c(t = !1) {
    return e({
        client: {
            clientName: "ANDROID_MUSIC",
            clientVersion: "7.21.50",
            androidSdkVersion: 34
        },
        headers: {
            "user-agent": "com.google.android.apps.youtube.music/7.21.50 (Linux; U; Android 14) gzip"
        }
    }, t ? {
        anonymous: !0
    } : {});
}
function d(e) {
    return (e || "").replace(/^VL/, "");
}
let p = "ytm:song:", f = "ytm:album:", y = "ytm:playlist:", m = "ytm:genre:", b = "ytm:radio:";
function g(e) {
    return `${y}${d(e)}`;
}
function h(e) {
    let t = (e || "").trim();
    if (t.startsWith(p)) {
        let e = t.slice(p.length).trim();
        return e ? {
            kind: "song",
            id: e
        } : null;
    }
    if (t.startsWith(f)) {
        let e = t.slice(f.length).trim();
        return e ? {
            kind: "album",
            id: e
        } : null;
    }
    if (t.startsWith(y)) {
        let e = d(t.slice(y.length).trim());
        return e ? {
            kind: "playlist",
            id: e
        } : null;
    }
    let i = /[?&]v=([a-zA-Z0-9_-]{11})(?:&|$)/.exec(t);
    if (null == i ? void 0 : i[1]) return {
        kind: "song",
        id: i[1]
    };
    let r = /[?&]list=([a-zA-Z0-9_-]+)(?:&|$)/.exec(t);
    if (null == r ? void 0 : r[1]) return {
        kind: "playlist",
        id: d(r[1])
    };
    let n = /music\.youtube\.com\/browse\/(MPREb_[a-zA-Z0-9_-]+)/.exec(t);
    return (null == n ? void 0 : n[1]) ? {
        kind: "album",
        id: n[1]
    } : null;
}
function v(e) {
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
function k(e) {
    let t = [];
    for(let i = 0; i < e.length; i++){
        let r = e.charCodeAt(i);
        if (r >= 0xd800 && r <= 0xdbff && i + 1 < e.length) {
            let t = e.charCodeAt(i + 1);
            t >= 0xdc00 && t <= 0xdfff && (r = 0x10000 + (r - 0xd800 << 10) + (t - 0xdc00), i++);
        }
        r < 0x80 ? t.push(r) : r < 0x800 ? t.push(0xc0 | r >> 6, 0x80 | 0x3f & r) : r < 0x10000 ? t.push(0xe0 | r >> 12, 0x80 | r >> 6 & 0x3f, 0x80 | 0x3f & r) : t.push(0xf0 | r >> 18, 0x80 | r >> 12 & 0x3f, 0x80 | r >> 6 & 0x3f, 0x80 | 0x3f & r);
    }
    return t;
}
let T = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function w(e) {
    let t = k(e), i = 8 * t.length;
    for(t.push(0x80); t.length % 64 != 56;)t.push(0);
    let r = Math.floor(i / 0x100000000), n = i >>> 0;
    for(let e = 24; e >= 0; e -= 8)t.push(r >>> e & 0xff);
    for(let e = 24; e >= 0; e -= 8)t.push(n >>> e & 0xff);
    let o = (e, t)=>e << t | e >>> 32 - t, l = [
        0x67452301,
        0xefcdab89,
        0x98badcfe,
        0x10325476,
        0xc3d2e1f0
    ], a = Array(80);
    for(let e = 0; e < t.length; e += 64){
        for(let i = 0; i < 16; i++)a[i] = t[e + 4 * i] << 24 | t[e + 4 * i + 1] << 16 | t[e + 4 * i + 2] << 8 | t[e + 4 * i + 3];
        for(let e = 16; e < 80; e++)a[e] = o(a[e - 3] ^ a[e - 8] ^ a[e - 14] ^ a[e - 16], 1);
        let [i, r, n, u, s] = l;
        for(let e = 0; e < 80; e++){
            let t, l;
            e < 20 ? (t = r & n | ~r & u, l = 0x5a827999) : e < 40 ? (t = r ^ n ^ u, l = 0x6ed9eba1) : e < 60 ? (t = r & n | r & u | n & u, l = 0x8f1bbcdc) : (t = r ^ n ^ u, l = 0xca62c1d6);
            let c = o(i, 5) + t + s + l + a[e] | 0;
            s = u, u = n, n = o(r, 30), r = i, i = c;
        }
        l[0] = l[0] + i | 0, l[1] = l[1] + r | 0, l[2] = l[2] + n | 0, l[3] = l[3] + u | 0, l[4] = l[4] + s | 0;
    }
    return l.map((e)=>(e >>> 0).toString(16).padStart(8, "0")).join("");
}
function O(e, t) {
    if (!e) return "";
    for (let i of e.split(";")){
        let e = i.indexOf("=");
        if (!(e <= 0) && i.slice(0, e).trim() === t) return i.slice(e + 1).trim();
    }
    return "";
}
function M(e) {
    return e.replace(/'\\''/g, "'").trim();
}
function A(e) {
    return e.replace(/\\(["\\])/g, "$1").trim();
}
function S(e, t) {
    let i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = RegExp(`(?:^|[\\s\\\\])(?:-H|--header)\\s+'${i}:\\s*((?:[^']|'\\\\'')*)'`, "i").exec(e);
    if (null == r ? void 0 : r[1]) return M(r[1]);
    let n = RegExp(`(?:^|[\\s\\\\])(?:-H|--header)\\s+"${i}:\\s*((?:[^"\\\\]|\\\\.)*)"`, "i").exec(e);
    if (null == n ? void 0 : n[1]) return A(n[1]);
    let o = RegExp(`"${i}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`, "i").exec(e);
    if (null == o ? void 0 : o[1]) return A(o[1]);
    let l = RegExp(`^\\s*${i}:\\s*(.+)$`, "im").exec(e);
    return (null == l ? void 0 : l[1]) ? l[1].trim() : "";
}
function P(e) {
    var t, i;
    let r = (e || "").trim();
    if (!r) return {
        cookie: "",
        authUser: "0",
        hasSapisid: !1
    };
    let n = r;
    /(?:^|\s)(?:curl\s+\^"|(?:-H|--header|-b|--cookie)\s+\^")/i.test(n) && (n = n.replace(/\^\r?\n/g, " ").replace(/\^([\s\S])/g, "$1"));
    let o = "", l = /(?:^|[\s\\])(?:-b|--cookie)\s+'((?:[^']|'\\'')*)'/.exec(n);
    if ((null == l ? void 0 : l[1]) && (o = M(l[1])), !o) {
        let e = /(?:^|[\s\\])(?:-b|--cookie)\s+"((?:[^"\\]|\\.)*)"/.exec(n);
        (null == e ? void 0 : e[1]) && (o = A(e[1]));
    }
    o || (o = S(n, "cookie")), o || /^\s*(?:curl\s+|fetch\s*\()/i.test(n) || (o = n.replace(/\r?\n+/g, "; ").trim());
    let a = S(n, "x-goog-authuser"), u = /^\d+$/.test(a) ? a : "0", s = S(n, "x-goog-pageid"), c = s && /^[A-Za-z0-9_-]+$/.test(s) ? s : void 0, d = !!(O(o, "__Secure-3PAPISID") || O(o, "SAPISID"));
    return t = v({
        cookie: o,
        authUser: u
    }, c ? {
        pageId: c
    } : {}), i = i = {
        hasSapisid: d
    }, Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(i)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var i = Object.getOwnPropertySymbols(e);
            t.push.apply(t, i);
        }
        return t;
    })(Object(i)).forEach(function(e) {
        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(i, e));
    }), t;
}
function I(e) {
    return P(e.cookie).hasSapisid;
}
function C(e, i, r = t, n = Math.floor(Date.now() / 1000)) {
    return i ? e.accessToken ? {
        authorization: `Bearer ${e.accessToken}`,
        "x-goog-request-time": String(n)
    } : {} : function(e, i = t, r = Math.floor(Date.now() / 1000)) {
        let n = P(e);
        if (!n.cookie) return {};
        let o = O(n.cookie, "__Secure-3PAPISID") || O(n.cookie, "SAPISID");
        if (!o) return {
            cookie: n.cookie
        };
        let l = w(`${r} ${o} ${i}`);
        return v({
            cookie: n.cookie,
            authorization: `SAPISIDHASH ${r}_${l}`,
            "x-goog-authuser": n.authUser
        }, n.pageId ? {
            "x-goog-pageid": n.pageId
        } : {});
    }(e.cookie, r, n);
}
function E(e) {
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
function D(e, t) {
    return t = null != t ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var i = Object.getOwnPropertySymbols(e);
            t.push.apply(t, i);
        }
        return t;
    })(Object(t)).forEach(function(i) {
        Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(t, i));
    }), e;
}
function x(e) {
    return null !== e && "object" == typeof e && !Array.isArray(e);
}
function j(e, t, i = []) {
    if (Array.isArray(e)) for (let r of e)j(r, t, i);
    else if (x(e)) for (let r of Object.keys(e))r === t ? i.push(e[r]) : j(e[r], t, i);
    return i;
}
function R(e, t) {
    return j(e, t)[0];
}
function _(e) {
    return x(e) ? "string" == typeof e.simpleText ? e.simpleText : Array.isArray(e.runs) ? e.runs.map((e)=>x(e) && "string" == typeof e.text ? e.text : "").join("") : "" : "";
}
function Y(e) {
    if (!e) return;
    let t = R(e, "thumbnails");
    if (!Array.isArray(t) || !t.length) return;
    let i = t[t.length - 1], r = x(i) && "string" == typeof i.url ? i.url : "";
    if (r) return r.replace(/=w\d+-h\d+[^/]*$/, "=w544-h544-l90-rj");
}
function $(e) {
    let t = (e || "").trim();
    return t && /^\d+(:\d{1,2})+$/.test(t) ? t.split(":").reduce((e, t)=>60 * e + Number(t), 0) : 0;
}
function U(e) {
    if (!Number.isFinite(e) || e <= 0) return "";
    let t = Math.round(e), i = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), n = t % 60;
    return i > 0 ? `${i}:${String(r).padStart(2, "0")}:${String(n).padStart(2, "0")}` : `${r}:${String(n).padStart(2, "0")}`;
}
function L(e) {
    if (!x(e)) return "";
    let t = e.browseEndpoint;
    if (!x(t)) return "";
    let i = t.browseEndpointContextSupportedConfigs;
    if (!x(i)) return "";
    let r = i.browseEndpointContextMusicConfig;
    return x(r) && "string" == typeof r.pageType ? r.pageType : "";
}
let N = new Set([
    "MUSIC_PAGE_TYPE_PODCAST_SHOW_DETAIL_PAGE",
    "MUSIC_PAGE_TYPE_NON_MUSIC_AUDIO_TRACK_PAGE"
]), W = new Set([
    "song",
    "video",
    "album",
    "single",
    "ep",
    "playlist",
    "artist",
    "podcast",
    "episode",
    "歌曲",
    "视频",
    "影片",
    "专辑",
    "專輯",
    "单曲",
    "單曲",
    "播放列表",
    "播放清單",
    "歌单",
    "歌單",
    "音乐人",
    "音樂人",
    "艺人",
    "藝人",
    "歌手"
]);
function F(e) {
    let t = {
        artists: [],
        album: null,
        duration: 0,
        names: [],
        rawTexts: []
    };
    if (!Array.isArray(e)) return t;
    for (let i of e){
        if (!x(i)) continue;
        let e = "string" == typeof i.text ? i.text.trim() : "";
        if (!e || /^\s*[•·,&]\s*$/.test(e)) continue;
        t.rawTexts.push(e);
        let r = i.navigationEndpoint, n = L(r), o = x(r) && x(r.browseEndpoint) && "string" == typeof r.browseEndpoint.browseId ? r.browseEndpoint.browseId : "";
        if (("MUSIC_PAGE_TYPE_ARTIST" === n || "MUSIC_PAGE_TYPE_USER_CHANNEL" === n) && o) t.artists.push({
            id: o,
            name: e
        });
        else if (("MUSIC_PAGE_TYPE_ALBUM" === n || "MUSIC_PAGE_TYPE_AUDIOBOOK" === n) && o) t.album = {
            id: o,
            name: e
        };
        else {
            let i = $(e);
            i > 0 ? t.duration = i : !function(e) {
                let t = e.trim();
                return !!(!t || /^\s*[•·,&]\s*$/.test(t) || W.has(t.toLowerCase()) || /(?:views|plays|subscribers|songs|tracks|次观看|次觀看|次播放|位订阅者|位訂閱者|首歌曲)/i.test(t));
            }(e) && t.names.push(e);
        }
    }
    return t;
}
function H(e, t, i, r, n) {
    return {
        id: e,
        name: t,
        artists: i.artists.length ? i.artists : i.names.slice(0, 1).map((e)=>({
                id: "",
                name: e
            })),
        album: i.album ? D(E({}, i.album), {
            imageUrl: r
        }) : void 0,
        duration: i.duration,
        imageUrl: r,
        unavailable: n || void 0
    };
}
function V(e, t, i, r) {
    if (!x(e) || !x(e.browseEndpoint)) return null;
    let n = "string" == typeof e.browseEndpoint.browseId ? e.browseEndpoint.browseId : "";
    if (!n || !t) return null;
    let o = L(e);
    if (N.has(o)) return null;
    let l = F(i);
    switch(o){
        case "MUSIC_PAGE_TYPE_ARTIST":
        case "MUSIC_PAGE_TYPE_USER_CHANNEL":
            {
                let e = l.rawTexts.find((e)=>/(?:subscriber|订阅|訂閱|monthly)/i.test(e));
                return {
                    kind: "artist",
                    value: E({
                        id: n,
                        name: t,
                        imageUrl: r
                    }, e ? {
                        subtitle: e
                    } : {})
                };
            }
        case "MUSIC_PAGE_TYPE_ALBUM":
        case "MUSIC_PAGE_TYPE_AUDIOBOOK":
            {
                let e = l.rawTexts.find((e)=>/^\d{4}$/.test(e));
                return {
                    kind: "album",
                    value: {
                        id: n,
                        name: t,
                        imageUrl: r,
                        artists: l.artists.length ? l.artists : l.names.filter((e)=>!/^\d{4}$/.test(e)).slice(0, 1).map((e)=>({
                                id: "",
                                name: e
                            })),
                        released: e
                    }
                };
            }
        case "MUSIC_PAGE_TYPE_PLAYLIST":
            {
                var a;
                let e = d(n);
                if (!e) return null;
                return {
                    kind: "playlist",
                    value: {
                        id: e,
                        name: t,
                        imageUrl: r,
                        owner: (null == (a = l.artists[0]) ? void 0 : a.name) || l.names[0] || ""
                    }
                };
            }
        default:
            return null;
    }
}
function B(e) {
    return x(e) && x(e.watchEndpoint) && "string" == typeof e.watchEndpoint.videoId ? e.watchEndpoint.videoId : "";
}
function G(e) {
    if (!x(e) || !x(e.watchEndpoint)) return !1;
    let t = x(e.watchEndpoint.watchEndpointMusicSupportedConfigs) ? e.watchEndpoint.watchEndpointMusicSupportedConfigs.watchEndpointMusicConfig : void 0;
    return !!x(t) && "MUSIC_VIDEO_TYPE_PODCAST_EPISODE" === ("string" == typeof t.musicVideoType ? t.musicVideoType : "");
}
function z(e) {
    let t = [];
    if (!Array.isArray(e)) return t;
    for (let i of e)if (x(i)) {
        if (x(i.musicResponsiveListItemRenderer)) {
            let e = function(e) {
                let t = (Array.isArray(e.flexColumns) ? e.flexColumns : []).map((e)=>x(e) && x(e.musicResponsiveListItemFlexColumnRenderer) ? e.musicResponsiveListItemFlexColumnRenderer.text : void 0), i = _(t[0]), r = x(t[0]) && Array.isArray(t[0].runs) ? t[0].runs : [], n = x(r[0]) ? r[0].navigationEndpoint : void 0, o = x(e.playlistItemData) ? e.playlistItemData : void 0, l = ("string" == typeof (null == o ? void 0 : o.videoId) ? o.videoId : "") || B(n), a = [];
                for (let e of t.slice(1))x(e) && Array.isArray(e.runs) && a.push(...e.runs, {
                    text: "•"
                });
                let u = (Array.isArray(e.fixedColumns) ? e.fixedColumns : []).map((e)=>x(e) && x(e.musicResponsiveListItemFixedColumnRenderer) ? _(e.musicResponsiveListItemFixedColumnRenderer.text) : ""), s = F(a);
                !s.duration && u[0] && (s.duration = $(u[0]));
                let c = Y(e.thumbnail);
                return l && i ? G(n) ? null : {
                    kind: "track",
                    value: H(l, i, s, c, "MUSIC_ITEM_RENDERER_DISPLAY_POLICY_GREY_OUT" === e.musicItemRendererDisplayPolicy)
                } : V(e.navigationEndpoint || n, i, a, c);
            }(i.musicResponsiveListItemRenderer);
            e && t.push(e);
        } else if (x(i.musicTwoRowItemRenderer)) {
            let e = function(e) {
                let t = _(e.title), i = x(e.subtitle) && Array.isArray(e.subtitle.runs) ? e.subtitle.runs : [], r = Y(e.thumbnailRenderer), n = e.navigationEndpoint, o = B(n);
                return o && t ? G(n) ? null : {
                    kind: "track",
                    value: H(o, t, F(i), r)
                } : V(n, t, i, r);
            }(i.musicTwoRowItemRenderer);
            e && t.push(e);
        }
    }
    return t;
}
function Q(e, t) {
    let i = [];
    for (let r of e)r.kind === t && i.push(r.value);
    return i;
}
function K(e) {
    return _(e.title) || _(R(e.header, "title"));
}
function q(e) {
    let t = [];
    for (let i of [
        ...j(e, "sectionListRenderer"),
        ...j(e, "sectionListContinuation")
    ])for (let e of Array.isArray(i.contents) ? i.contents : []){
        if (!x(e)) continue;
        if (x(e.musicCardShelfRenderer)) {
            let i = function(e) {
                let t = [], i = _(e.title), r = x(e.subtitle) && Array.isArray(e.subtitle.runs) ? e.subtitle.runs : [], n = Y(e.thumbnail), o = x(e.title) && Array.isArray(e.title.runs) ? e.title.runs : [], l = (x(o[0]) ? o[0].navigationEndpoint : void 0) || e.onTap, a = B(l);
                if (a && i && !G(l)) t.push({
                    kind: "track",
                    value: H(a, i, F(r), n)
                });
                else {
                    let e = V(l, i, r, n);
                    e && t.push(e);
                }
                return Array.isArray(e.contents) && t.push(...z(e.contents)), t;
            }(e.musicCardShelfRenderer);
            i.length && t.push({
                title: K(e.musicCardShelfRenderer) || "Top Result",
                tracks: Q(i, "track"),
                albums: Q(i, "album"),
                artists: Q(i, "artist"),
                playlists: Q(i, "playlist")
            });
            continue;
        }
        if (x(e.itemSectionRenderer)) {
            let i = z(e.itemSectionRenderer.contents);
            i.length && t.push({
                title: "",
                tracks: Q(i, "track"),
                albums: Q(i, "album"),
                artists: Q(i, "artist"),
                playlists: Q(i, "playlist")
            });
            continue;
        }
        let i = x(e.musicCarouselShelfRenderer) && e.musicCarouselShelfRenderer || x(e.musicShelfRenderer) && e.musicShelfRenderer || x(e.musicPlaylistShelfRenderer) && e.musicPlaylistShelfRenderer || x(e.gridRenderer) && e.gridRenderer || null;
        if (!i) continue;
        let r = z(i.contents || i.items);
        if (!r.length) continue;
        let n = function(e) {
            let t = R(e.header, "browseEndpoint") || R(e.bottomEndpoint, "browseEndpoint");
            return x(t) ? {
                browseId: "string" == typeof t.browseId ? t.browseId : void 0,
                browseParams: "string" == typeof t.params ? t.params : void 0
            } : {};
        }(i);
        t.push(E({
            title: K(i),
            tracks: Q(r, "track"),
            albums: Q(r, "album"),
            artists: Q(r, "artist"),
            playlists: Q(r, "playlist")
        }, n));
    }
    return t;
}
function X(e) {
    if (!e) return "";
    let t = R(e, "nextContinuationData");
    if ("string" == typeof (null == t ? void 0 : t.continuation) && t.continuation) return t.continuation;
    let i = R(e, "continuationCommand");
    return "string" == typeof (null == i ? void 0 : i.token) ? i.token : "";
}
function Z(e) {
    let t = R(e, "onResponseReceivedActions") || R(e, "musicShelfContinuation") || R(e, "musicPlaylistShelfContinuation");
    if (t) return {
        items: z(j(t, "continuationItems")[0] || t.contents || []),
        token: X(t)
    };
    let i = R(e, "musicPlaylistShelfRenderer") || R(e, "musicShelfRenderer");
    return {
        items: z(null == i ? void 0 : i.contents),
        token: X(i)
    };
}
function J(e) {
    let t = "string" == typeof e.videoId ? e.videoId : "", i = _(e.title);
    if (!t || !i) return null;
    let r = F(x(e.longBylineText) && Array.isArray(e.longBylineText.runs) ? e.longBylineText.runs : x(e.shortBylineText) && Array.isArray(e.shortBylineText.runs) ? e.shortBylineText.runs : []);
    return r.duration = $(_(e.lengthText)), H(t, i, r, Y(e.thumbnail));
}
function ee(e) {
    return R(e, "musicResponsiveHeaderRenderer") || R(e, "musicDetailHeaderRenderer") || {};
}
function et(e) {
    let t = new Set(), i = [];
    for (let r of e)!r.id || !r.name || t.has(r.id) || (t.add(r.id), i.push(D(E({
        id: r.id,
        title: r.name
    }, r.imageUrl ? {
        avatar: r.imageUrl
    } : {}), {
        role: "歌手"
    })));
    return i.length ? i : void 0;
}
function ei(e) {
    var t, i, r;
    let n = e.artists.map((e)=>e.name).filter(Boolean).join(" / ") || (null == (t = e.album) ? void 0 : t.name) || void 0, o = e.imageUrl || (null == (i = e.album) ? void 0 : i.imageUrl), l = et(e.artists), a = U(e.duration);
    return E({
        id: e.id,
        type: "url",
        mediaType: "song",
        link: (r = e.id, `${p}${r}`),
        title: e.name
    }, n ? {
        subtitle: n
    } : {}, o ? {
        posterPath: o,
        coverUrl: o
    } : {}, e.duration > 0 ? {
        duration: e.duration,
        durationText: a
    } : {}, l ? {
        peoples: l
    } : {});
}
function er(e) {
    var t;
    let i = e.artists.map((e)=>e.name).filter(Boolean).join(" / "), r = et(e.artists);
    return E({
        id: e.id,
        type: "url",
        mediaType: "album",
        link: (t = e.id, `${f}${t}`),
        title: e.name
    }, i ? {
        subtitle: i
    } : {}, e.imageUrl ? {
        posterPath: e.imageUrl,
        coverUrl: e.imageUrl
    } : {}, e.released ? {
        releaseDate: e.released
    } : {}, r ? {
        peoples: r
    } : {});
}
function en(e) {
    let t = d(e.id);
    return E({
        id: t,
        type: "url",
        mediaType: "playlist",
        link: g(t),
        title: e.name
    }, e.owner ? {
        subtitle: e.owner
    } : {}, e.imageUrl ? {
        posterPath: e.imageUrl,
        coverUrl: e.imageUrl
    } : {});
}
function eo(e, t) {
    return E({
        id: e.id,
        type: "person",
        mediaType: "person",
        title: e.name
    }, e.subtitle ? {
        subtitle: e.subtitle
    } : {}, e.imageUrl ? {
        avatar: e.imageUrl,
        posterPath: e.imageUrl,
        coverUrl: e.imageUrl
    } : {}, t ? {
        description: t
    } : {});
}
function el(e) {
    let t = new Set(), i = [];
    for (let r of e){
        let e = `${r.mediaType || r.type}:${r.id}`;
        t.has(e) || (t.add(e), i.push(r));
    }
    return i;
}
function ea(e) {
    let t = [], i = [];
    for (let l of j(e, "tileRenderer")){
        var r, n, o;
        let e = l.onSelectCommand || {}, a = R(l.metadata, "tileMetadataRenderer") || {}, u = R(l.header, "tileHeaderRenderer") || {}, s = _(a.title), c = Y(u.thumbnail), d = _(null == (r = R(a.lines, "lineItemRenderer")) ? void 0 : r.text), p = e.watchEndpoint, f = String((null == (n = e.browseEndpoint) ? void 0 : n.browseId) || "");
        "string" == typeof (null == p ? void 0 : p.videoId) && s ? t.push(E({
            id: p.videoId,
            name: s,
            artists: d ? [
                {
                    id: "",
                    name: d
                }
            ] : [],
            duration: $(_(null == (o = R(u.thumbnailOverlays, "thumbnailOverlayTimeStatusRenderer")) ? void 0 : o.text))
        }, c ? {
            imageUrl: c
        } : {})) : f.startsWith("VL") && s && i.push(E({
            id: f.slice(2),
            name: s
        }, c ? {
            imageUrl: c
        } : {}));
    }
    let l = R(e, "nextContinuationData");
    return {
        tracks: t,
        playlists: i,
        token: "string" == typeof (null == l ? void 0 : l.continuation) ? l.continuation : ""
    };
}
function eu(e) {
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
function es(e, t) {
    return t = null != t ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var i = Object.getOwnPropertySymbols(e);
            t.push.apply(t, i);
        }
        return t;
    })(Object(t)).forEach(function(i) {
        Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(t, i));
    }), e;
}
let ec = "ytm:config", ed = "ytm:visitor", ep = "ytm:tokens", ef = "ytm:searchSeen", ey = "ytm:streams", em = "ytm:lyrics", eb = "ytm:songMeta", eg = "ytm:lastPlayed", eh = "ytm:radioSeeds", ev = "ytm:loginToken", ek = "ytm:activeLogin", eT = "ytm:loginExpired", ew = {
    cookie: "",
    language: "zh-CN",
    audioFormat: "aac",
    playerType: "auto",
    reportHistory: !1
};
function eO(e) {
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
function eM(e, t) {
    try {
        Widget.storage.set(e, t);
    } catch (e) {}
}
function eA(e) {
    try {
        Widget.storage.remove(e);
    } catch (e) {}
}
function eS(e) {
    return "opus" === e || "best" === e || "aac" === e ? e : "aac";
}
function eP(e) {
    return "system" === e || "app" === e || "auto" === e ? e : "auto";
}
function eI() {
    let e = eO(ev);
    return e && "object" == typeof e && "string" == typeof e.accessToken && e.accessToken ? {
        accessToken: e.accessToken,
        refreshToken: "string" == typeof e.refreshToken ? e.refreshToken : "",
        expiresAt: Number(e.expiresAt) || 0
    } : null;
}
function eC(e, t) {
    return P(e).hasSapisid ? `cookie:${w(e)}` : t ? `token:${w(JSON.stringify(t))}` : "anonymous";
}
function eE(e) {
    var t;
    let i = eI(), r = eC(e.cookie, i), n = eO(ek), o = null != (t = null == i ? void 0 : i.accessToken) ? t : "";
    if (i && !0 === eO(eT) && eA(eT), (null == n ? void 0 : n.key) === r) return es(eu({}, e), {
        accessToken: o,
        sessionId: n.sessionId
    });
    let l = `${Date.now()}-${Math.random()}`;
    for (let e of [
        ep,
        ef,
        ey,
        em,
        eb,
        eg,
        eh
    ])eA(e);
    return eM(ek, {
        sessionId: l,
        key: r
    }), es(eu({}, e), {
        accessToken: o,
        sessionId: l
    });
}
function eD(e) {
    let t = eO(ek), i = eI();
    if ((null == t ? void 0 : t.sessionId) !== e.sessionId || t.key !== eC(ej().cookie, i)) throw Error(Widget.i18n("登录状态已变化，请重试"));
    return i;
}
function ex(e, t, i) {
    let r = eD(e);
    if ((null == r ? void 0 : r.accessToken) !== t.accessToken || r.refreshToken !== t.refreshToken || r.expiresAt !== t.expiresAt) {
        var n;
        return es(eu({}, e), {
            accessToken: null != (n = null == r ? void 0 : r.accessToken) ? n : ""
        });
    }
    return i ? (eM(ev, i), eM(ek, {
        sessionId: e.sessionId,
        key: eC(e.cookie, i)
    }), es(eu({}, e), {
        accessToken: i.accessToken
    })) : (eA(ev), eM(eT, !0), eE(ej()));
}
function ej() {
    let e = eO(ec);
    return e && "object" == typeof e ? {
        cookie: "string" == typeof e.cookie ? e.cookie : ew.cookie,
        language: "string" == typeof e.language && e.language ? e.language : ew.language,
        audioFormat: eS(e.audioFormat),
        playerType: eP(e.playerType),
        reportHistory: !!e.reportHistory
    } : eu({}, ew);
}
function eR(e, t) {
    return `${e}\u0000${t}`;
}
function e_(e, t) {
    if (t <= 1) return null;
    let i = eO(ep);
    if (!i || "object" != typeof i) return null;
    let r = i[eR(e, t)];
    return "string" == typeof r && r ? r : null;
}
function eY(e, t, i, r) {
    if (eD(e), !r || i <= 1) return;
    let n = eO(ep), o = n && "object" == typeof n ? eu({}, n) : {}, l = eR(t, i);
    delete o[l], o[l] = r;
    let a = Object.keys(o);
    if (a.length > 60) for (let e of a.slice(0, a.length - 60))delete o[e];
    eM(ep, o);
}
function e$(e, t) {
    eD(e);
    let i = eO(ep);
    if (!i || "object" != typeof i) return;
    let r = `${t}\u0000`, n = !1, o = {};
    for (let [e, t] of Object.entries(i)){
        if (e.startsWith(r)) {
            n = !0;
            continue;
        }
        o[e] = t;
    }
    n && eM(ep, o);
}
function eU() {
    let e = eO(eh);
    return Array.isArray(e) ? e.filter((e)=>"string" == typeof e && e.length > 0) : [];
}
function eL(e, t) {
    eD(e);
    let i = t.filter((e)=>"string" == typeof e && e.length > 0);
    i.length && eM(eh, Array.from(new Set([
        ...i,
        ...eU()
    ])).slice(0, 12));
}
function eN(e, t) {
    eD(e);
    let i = t.filter((e)=>"song" === e.mediaType && "string" == typeof e.id && e.id);
    if (!i.length) return;
    let r = eO(eb), n = r && "object" == typeof r ? eu({}, r) : {};
    for (let e of i){
        var o;
        let t = String(e.id);
        delete n[t], n[t] = eu({
            id: t,
            title: e.title
        }, e.subtitle ? {
            subtitle: e.subtitle
        } : {}, e.posterPath ? {
            posterPath: e.posterPath
        } : {}, e.coverUrl ? {
            coverUrl: e.coverUrl
        } : {}, "number" == typeof e.duration ? {
            duration: e.duration
        } : {}, e.durationText ? {
            durationText: e.durationText
        } : {}, (null == (o = e.peoples) ? void 0 : o.length) ? {
            peoples: e.peoples
        } : {});
    }
    let l = Object.keys(n);
    if (l.length > 120) for (let e of l.slice(0, l.length - 120))delete n[e];
    eM(eb, n);
}
function eW(e, t, i, r, n, o, l) {
    try {
        var a = e[o](l), u = a.value;
    } catch (e) {
        i(e);
        return;
    }
    a.done ? t(u) : Promise.resolve(u).then(r, n);
}
function eF(e) {
    return function() {
        var t = this, i = arguments;
        return new Promise(function(r, n) {
            var o = e.apply(t, i);
            function l(e) {
                eW(o, r, n, l, a, "next", e);
            }
            function a(e) {
                eW(o, r, n, l, a, "throw", e);
            }
            l(void 0);
        });
    };
}
function eH(e) {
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
function eV(e, t) {
    return t = null != t ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var i = Object.getOwnPropertySymbols(e);
            t.push.apply(t, i);
        }
        return t;
    })(Object(t)).forEach(function(i) {
        Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(t, i));
    }), e;
}
function eB(e) {
    let t = e && "object" == typeof e && "message" in e ? String(e.message) : String(e);
    return /^HTTP\s+401\b/i.test(t);
}
function eG(e) {
    return eF(function*(e, t = Date.now()) {
        let i, n = eD(e);
        if (!n || n.expiresAt - 300000 > t) {
            var o;
            return eV(eH({}, e), {
                accessToken: null != (o = null == n ? void 0 : n.accessToken) ? o : ""
            });
        }
        if (!n.refreshToken) return ex(e, n, null);
        try {
            i = (yield Widget.http.request({
                url: r,
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                data: {
                    refreshToken: n.refreshToken
                },
                timeout: 10
            })).data;
        } catch (t) {
            if (eB(t)) return ex(e, n, null);
            console.warn("refreshing YouTube Music login failed:", t instanceof Error ? t.message : String(t));
        }
        if ("string" != typeof (null == i ? void 0 : i.accessToken) || !i.accessToken) {
            let i = eD(e);
            return eV(eH({}, e), {
                accessToken: i && i.expiresAt > t ? i.accessToken : ""
            });
        }
        return ex(e, n, {
            accessToken: i.accessToken,
            refreshToken: "string" == typeof i.refreshToken && i.refreshToken ? i.refreshToken : n.refreshToken,
            expiresAt: Number(i.expiresAt) || t + 3600000
        });
    }).apply(this, arguments);
}
function ez(e, t) {
    return eF(function*() {
        let i = yield eG(function(e) {
            let t = ej();
            if (!e) return eE(t);
            let i = {
                cookie: "string" == typeof e.cookie ? e.cookie.trim() : t.cookie,
                language: "string" == typeof e.language && e.language.trim() ? e.language.trim() : t.language,
                audioFormat: void 0 !== e.audioFormat ? eS(e.audioFormat) : t.audioFormat,
                playerType: void 0 !== e.playerType ? eP(e.playerType) : t.playerType,
                reportHistory: void 0 !== e.reportHistory ? "true" === e.reportHistory : t.reportHistory
            };
            return eM(ec, i), eE(i);
        }(e));
        eD(i);
        let r = yield t(i);
        return eD(i), r;
    })();
}
function eQ(e) {
    return (t)=>ez(t, (i)=>e(t, i));
}
function eK(e, i, r) {
    return eF(function*(e, i, r, o = s(r.language), l = 20, a = !1) {
        var u;
        let c = eD(r), d = o.loginToken && r.accessToken ? c : null, p = o.anonymous ? {} : C({
            cookie: r.cookie,
            accessToken: null != (u = null == d ? void 0 : d.accessToken) ? u : ""
        }, !!o.loginToken, t), f = eH({
            "content-type": "application/json",
            "user-agent": n,
            origin: t,
            "x-origin": t
        }, p, o.headers || {});
        try {
            let n = yield Widget.http.request({
                url: `${t}/youtubei/v1/${e}?prettyPrint=false`,
                method: "POST",
                headers: f,
                data: eH({
                    context: {
                        client: o.client
                    }
                }, i),
                timeout: l
            });
            return eD(r), n.data;
        } catch (t) {
            if (eD(r), !o.anonymous && eB(t)) {
                if (d) {
                    let t = ex(r, d, a ? null : eV(eH({}, d), {
                        expiresAt: 0
                    })), n = a || t.accessToken !== d.accessToken ? t : yield eG(t);
                    if (!a && n.accessToken && n.accessToken !== d.accessToken) return eK(e, i, n, o, l, !0);
                    if (eD(n)) throw Error(Widget.i18n("YouTube Music 登录续期失败，请稍后重试"));
                    throw Error(Widget.i18n("YouTube Music 登录已失效，请在模块设置的「模块操作」里点「登录 YouTube Music」重新登录"));
                }
                if (r.cookie) throw Error(Widget.i18n("YouTube Music 登录状态已失效，请更新 Cookie"));
            }
            throw t;
        }
    }).apply(this, arguments);
}
function eq(e, t, i = {}) {
    return eK("browse", eH({
        browseId: e
    }, i), t);
}
function eX(e, t) {
    return eK("browse", {
        continuation: e
    }, t);
}
function eZ(e, t) {
    return eK("browse", e, t, {
        client: {
            clientName: "TVHTML5",
            clientVersion: "7.20250101.00.00",
            hl: u(t.language)
        },
        headers: {
            "user-agent": "Mozilla/5.0 (ChromiumStylePlatform) Cobalt/Version"
        },
        loginToken: !0
    });
}
function eJ(e, t) {
    return eF(function*() {
        let i = Array.from(new Set(e.filter((e)=>!e.duration).map((e)=>e.id))).slice(0, 100);
        if (!i.length) return e;
        let r = {};
        try {
            let e = yield eK("music/get_queue", {
                videoIds: i
            }, t);
            for (let t of j(e, "playlistPanelVideoRenderer")){
                let e = "string" == typeof t.videoId ? t.videoId : "", i = $(_(t.lengthText));
                e && i > 0 && (r[e] = i);
            }
        } catch (e) {
            eD(t), console.warn("music/get_queue failed:", e instanceof Error ? e.message : String(e));
        }
        for (let t of e)!t.duration && r[t.id] && (t.duration = r[t.id]);
        return e;
    })();
}
function e0(e, t = !1) {
    return eF(function*() {
        if (!t) {
            let e = function(e = Date.now()) {
                let t = eO(ed);
                return (null == t ? void 0 : t.value) && "number" == typeof t.cachedAt && !(e - t.cachedAt > 21600000) ? t.value : "";
            }();
            if (e) return e;
        }
        let i = (yield eK("visitor_id", {}, e, eV(eH({}, s(e.language)), {
            anonymous: !0
        }))).responseContext, r = "string" == typeof (null == i ? void 0 : i.visitorData) ? i.visitorData : "";
        if (!r) throw Error(Widget.i18n("YouTube 未返回有效的访问标识 (visitorData)"));
        return eD(e), !function(e, t = Date.now()) {
            e && eM(ed, {
                value: e,
                cachedAt: t
            });
        }(r), r;
    })();
}
function e1(e, t, i, r, n, o, l) {
    try {
        var a = e[o](l), u = a.value;
    } catch (e) {
        i(e);
        return;
    }
    a.done ? t(u) : Promise.resolve(u).then(r, n);
}
function e2(e) {
    return function() {
        var t = this, i = arguments;
        return new Promise(function(r, n) {
            var o = e.apply(t, i);
            function l(e) {
                e1(o, r, n, l, a, "next", e);
            }
            function a(e) {
                e1(o, r, n, l, a, "throw", e);
            }
            l(void 0);
        });
    };
}
let e6 = /^[A-Za-z0-9_-]{11}$/;
function e3(e, t = "text/plain") {
    return `data:${t};charset=utf-8;base64,${function(e) {
        let t = k(e), i = "";
        for(let e = 0; e < t.length; e += 3){
            let r = t[e], n = e + 1 < t.length, o = e + 2 < t.length, l = r << 16 | (n ? t[e + 1] : 0) << 8 | (o ? t[e + 2] : 0);
            i += T[l >>> 18 & 0x3f], i += T[l >>> 12 & 0x3f], i += n ? T[l >>> 6 & 0x3f] : "=", i += o ? T[0x3f & l] : "=";
        }
        return i;
    }(e)}`;
}
function e4(e) {
    let t = R(e, "timedLyricsData");
    if (Array.isArray(t) && t.length > 0) {
        let e = [], i = [], r = !1;
        for (let n of t){
            if (!n || "object" != typeof n) continue;
            let t = "string" == typeof n.lyricLine ? n.lyricLine.trim() : "";
            if (!t) continue;
            i.push(t);
            let o = n.cueRange, l = null == o ? void 0 : o.startTimeMilliseconds, a = "number" == typeof l ? l : "string" == typeof l ? Number(l) : 0 / 0;
            Number.isFinite(a) && a >= 0 && (r = !0, e.push({
                startMs: a,
                text: t
            }));
        }
        if (r && e.length > 0) return {
            syncedLrc: e.filter((e)=>e.text.trim().length > 0).sort((e, t)=>e.startMs - t.startMs).map((e)=>{
                var t;
                let i, r, n;
                return `${n = Math.floor((r = Math.floor((i = Math.round((Number.isFinite(t = e.startMs) ? Math.max(0, t) : 0) / 10)) / 100)) / 60), `[${String(n).padStart(2, "0")}:${String(r % 60).padStart(2, "0")}.${String(i % 100).padStart(2, "0")}]`}${e.text.trim()}`;
            }).join("\n")
        };
        if (i.length > 0) return {
            plainText: i.join("\n")
        };
    }
    let i = R(e, "musicDescriptionShelfRenderer");
    if (i) {
        let e = _(i.description).trim();
        if (e) return {
            plainText: e
        };
    }
    return {};
}
function e8(e, t) {
    let i = [], r = function(e, t = "und") {
        return /[\u3040-\u30ff]/.test(e) ? "ja" : /[\uac00-\ud7af]/.test(e) ? "ko" : /[\u4e00-\u9fff]/.test(e) ? "zh" : /[\u0400-\u04ff]/.test(e) ? "ru" : /[A-Za-z]/.test(e) ? "en" : t || "und";
    }(t.syncedLrc || t.plainText || "", t.lang || "und");
    return t.syncedLrc ? i.push({
        id: `ytm:${e}:synced`,
        title: Widget.i18n("YouTube Music（同步歌词）"),
        lang: r,
        url: e3(t.syncedLrc)
    }) : t.plainText && i.push({
        id: `ytm:${e}:plain`,
        title: Widget.i18n("YouTube Music（纯文本歌词）"),
        lang: r,
        url: e3(t.plainText)
    }), i;
}
let e5 = eQ(function(e, t) {
    return e2(function*() {
        var i, r;
        let n = e.link ? h(e.link) : null, o = (null == n ? void 0 : n.kind) === "song";
        if (!o && ("movie" === e.type || "tv" === e.type || (e.tmdbId || "").trim() || (e.imdbId || "").trim())) return [];
        let l = (e.id || "").trim(), a = l ? h(l) : null, u = o ? n.id : (null == a ? void 0 : a.kind) === "song" ? a.id : e6.test(l) ? l : "";
        if (!u) return [];
        let s = I(t) ? "auth" : "anon", d = `ytm:${s}:${u}`, p = function(e) {
            let t = eO(em);
            if (!t || "object" != typeof t) return null;
            let i = t[e];
            return !i || "number" != typeof i.cachedAt || Date.now() - i.cachedAt > 86400000 ? null : i;
        }(d);
        if (p) return e8(u, p);
        let f = yield e2(function*() {
            let e;
            try {
                e = yield eK("next", {
                    videoId: u,
                    isAudioOnly: !0
                }, t, void 0, 8);
            } catch (e) {
                return console.warn(`YouTube Music next (lyrics) failed for ${u}:`, e instanceof Error ? e.message : e), {};
            }
            let i = j(e, "browseId").find((e)=>"string" == typeof e && e.startsWith("MPLY"));
            if (!i) return {};
            try {
                let e = yield e2(function*() {
                    try {
                        return yield eK("browse", {
                            browseId: i
                        }, t, c(!1), 8);
                    } catch (e) {
                        if (!I(t)) throw e;
                        return eK("browse", {
                            browseId: i
                        }, t, c(!0), 8);
                    }
                })(), r = e4(e);
                if (r.syncedLrc || r.plainText) return r;
            } catch (e) {
                console.warn(`YouTube Music ANDROID_MUSIC lyrics browse failed for ${i}:`, e instanceof Error ? e.message : e);
            }
            try {
                let e = yield eq(i, t);
                return e4(e);
            } catch (e) {
                return console.warn(`YouTube Music WEB_REMIX lyrics browse failed for ${i}:`, e instanceof Error ? e.message : e), {};
            }
        })(), y = (i = function(e) {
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
        }({}, f.syncedLrc ? {
            syncedLrc: f.syncedLrc
        } : {}, f.plainText ? {
            plainText: f.plainText
        } : {}), r = r = {
            lang: t.language
        }, Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(r)) : (function(e) {
            var t = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var i = Object.getOwnPropertySymbols(e);
                t.push.apply(t, i);
            }
            return t;
        })(Object(r)).forEach(function(e) {
            Object.defineProperty(i, e, Object.getOwnPropertyDescriptor(r, e));
        }), i);
        return !function(e, t, i) {
            if (eD(e), !i.syncedLrc && !i.plainText) return;
            let r = eO(em), n = r && "object" == typeof r ? eu({}, r) : {};
            delete n[t], n[t] = es(eu({}, i), {
                cachedAt: Date.now()
            });
            let o = Object.keys(n);
            if (o.length > 30) for (let e of o.slice(0, o.length - 30))delete n[e];
            eM(em, n);
        }(t, d, y), e8(u, y);
    })();
});
function e9(e, t, i, r, n, o, l) {
    try {
        var a = e[o](l), u = a.value;
    } catch (e) {
        i(e);
        return;
    }
    a.done ? t(u) : Promise.resolve(u).then(r, n);
}
function e7(e) {
    return function() {
        var t = this, i = arguments;
        return new Promise(function(r, n) {
            var o = e.apply(t, i);
            function l(e) {
                e9(o, r, n, l, a, "next", e);
            }
            function a(e) {
                e9(o, r, n, l, a, "throw", e);
            }
            l(void 0);
        });
    };
}
function te(e) {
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
function tt(e, t) {
    return t = null != t ? t : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : (function(e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var i = Object.getOwnPropertySymbols(e);
            t.push.apply(t, i);
        }
        return t;
    })(Object(t)).forEach(function(i) {
        Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(t, i));
    }), e;
}
let ti = eQ(function(e, t) {
    return e7(function*() {
        let i, r = e.filter || "all", n = tc(e.page);
        t.accessToken || !t.cookie || P(t.cookie).hasSapisid || console.warn("YouTube Music Cookie appears incomplete (missing SAPISID / __Secure-3PAPISID); falling back to anonymous catalog.");
        let o = `home:${I(t) ? "auth" : "anon"}:${t.language}`;
        if (1 === n) i = yield eq("FEmusic_home", t);
        else {
            let e = e_(o, n);
            if (!e) return [];
            i = yield eX(e, t);
        }
        let l = q(i), a = X(R(i, "sectionListRenderer") || R(i, "sectionListContinuation"));
        if (1 === n && a && 8 > l.reduce((e, t)=>e + t.tracks.length + t.albums.length + t.playlists.length, 0)) {
            let e = yield eX(a, t);
            l = l.concat(q(e)), a = X(R(e, "sectionListContinuation"));
        }
        let u = yield tp(l, t, r);
        if (a && u.length && eY(t, o, n + 1, a), 1 === n && !u.length) {
            let e = yield eq("FEmusic_explore", t);
            u = yield tp(q(e), t, r);
        }
        return u;
    })();
}), tr = eQ(function(e, t) {
    return e7(function*() {
        let i = e.category || "all", r = q((yield eq("FEmusic_charts", t)));
        if ("all" === i) {
            let i = r.flatMap((e)=>e.tracks);
            i.length && (yield eJ(i, t), eL(t, i.slice(0, 6).map((e)=>e.id)));
            let n = el([
                ...i.map(ei),
                ...r.flatMap((e)=>e.playlists).map(en),
                ...r.flatMap((e)=>e.albums).map(er),
                ...r.flatMap((e)=>e.artists).map((e)=>eo(e))
            ]);
            return eN(t, n), td(n, e);
        }
        return td((yield tp(r, t, i)), e);
    })();
}), tn = eQ(function(e, t) {
    return e7(function*() {
        let i = e.category || "all", r = yield eq("FEmusic_new_releases", t);
        return td((yield tp(q(r), t, i)), e);
    })();
}), to = eQ(function(e, t) {
    return e7(function*() {
        let i = (e.genreId || "").trim();
        if (!i) {
            let i = [];
            try {
                let e = yield eq("FEmusic_moods_and_genres", t);
                i = (function(e) {
                    let t = new Set(), i = [];
                    for (let r of j(e, "musicNavigationButtonRenderer")){
                        let e = _(r.buttonText), n = x(r.clickCommand) ? r.clickCommand : void 0, o = n && x(n.browseEndpoint) ? n.browseEndpoint : void 0, l = "string" == typeof (null == o ? void 0 : o.browseId) ? o.browseId : "", a = "string" == typeof (null == o ? void 0 : o.params) ? o.params : "";
                        !e || "FEmusic_moods_and_genres_category" !== l || !a || t.has(a) || (t.add(a), i.push({
                            id: a,
                            title: e,
                            browseId: l,
                            params: a
                        }));
                    }
                    return i;
                })(e).map((e)=>{
                    var t;
                    return {
                        id: e.id,
                        type: "url",
                        mediaType: "genre",
                        link: (t = e.params, `${m}${t}`),
                        title: e.title
                    };
                });
            } catch (e) {}
            return i.length || (i = q((yield eq("FEmusic_charts", t))).filter((e)=>/(?:genre|流派|風格|风格)/i.test(e.title)).flatMap((e)=>e.playlists).map((e)=>{
                var t;
                return te({
                    id: `pl:${e.id}`,
                    type: "url",
                    mediaType: "genre",
                    link: (t = `pl:${e.id}`, `${m}${t}`),
                    title: e.name
                }, e.owner ? {
                    subtitle: e.owner
                } : {}, e.imageUrl ? {
                    posterPath: e.imageUrl,
                    coverUrl: e.imageUrl
                } : {});
            })), td(i, e, 40);
        }
        let r = tf(i, m), n = e.section || "albums";
        if (r.startsWith("pl:")) {
            let i = r.slice(3);
            if (!i) return [];
            let o = yield ty(i, t, 1);
            if ("songs" === n) {
                let i = o.map(ei);
                return eN(t, i), td(i, e);
            }
            return "artists" === n ? td(el(o.flatMap((e)=>e.artists).filter((e)=>e.id).map((e)=>eo(e))), e) : "albums" === n ? td(el(o.flatMap((e)=>{
                var t;
                return (null == (t = e.album) ? void 0 : t.id) ? [
                    er({
                        id: e.album.id,
                        name: e.album.name,
                        imageUrl: e.album.imageUrl || e.imageUrl,
                        artists: e.artists
                    })
                ] : [];
            })), e) : [];
        }
        let o = q((yield eq("FEmusic_moods_and_genres_category", t, {
            params: r
        })));
        if ("albums" === n) {
            let t = el(o.flatMap((e)=>e.albums).map(er));
            return t.length ? td(t, e) : td(el(o.flatMap((e)=>e.playlists).map(en)), e);
        }
        if ("artists" === n) return td(el(o.flatMap((e)=>e.artists).map((e)=>eo(e))), e);
        if ("songs" === n) {
            let i = o.flatMap((e)=>e.tracks);
            if (i.length) yield eJ(i, t);
            else {
                let e = o.flatMap((e)=>e.playlists)[0];
                e && (i = yield ty(e.id, t, 1));
            }
            let r = el(i.map(ei));
            return eN(t, r), td(r, e);
        }
        return [];
    })();
}), tl = eQ(function(e, t) {
    return e7(function*() {
        var i;
        let r = (e.radioId || "").trim();
        if (!r) {
            let r = [
                {
                    id: "personal",
                    type: "url",
                    mediaType: "radio",
                    link: `${b}personal`,
                    title: Widget.i18n("个性电台"),
                    subtitle: Widget.i18n("根据你最近听过的音乐持续推荐相似曲目"),
                    description: Widget.i18n("根据你最近听过的音乐持续推荐相似曲目")
                }
            ];
            try {
                let e = yield eq("FEmusic_charts", t);
                for (let t of q(e).flatMap((e)=>e.playlists).slice(0, 12))r.push(te({
                    id: `pl:${t.id}`,
                    type: "url",
                    mediaType: "radio",
                    link: (i = `pl:${t.id}`, `${b}${i}`),
                    title: t.name
                }, t.owner ? {
                    subtitle: t.owner
                } : {}, t.imageUrl ? {
                    posterPath: t.imageUrl,
                    coverUrl: t.imageUrl
                } : {}));
            } catch (e) {}
            return td(r, e);
        }
        let n = e.section || "songs", o = yield e7(function*() {
            let e, i = tf(r, b), n = "";
            if ("personal" === i) {
                let i = yield e7(function*() {
                    let e, i = "string" == typeof (e = eO(eg)) ? e : "";
                    if (i) return i;
                    let r = eU();
                    if (r[0]) return r[0];
                    let n = q((yield eq("FEmusic_home", t))).flatMap((e)=>e.tracks)[0];
                    if (null == n ? void 0 : n.id) return eL(t, [
                        n.id
                    ]), n.id;
                    let o = q((yield eq("FEmusic_new_releases", t))).flatMap((e)=>e.tracks)[0];
                    return (null == o ? void 0 : o.id) ? (eL(t, [
                        o.id
                    ]), o.id) : "";
                })();
                if (!i) return [];
                n = i, e = {
                    videoId: i,
                    playlistId: `RDAMVM${i}`,
                    isAudioOnly: !0,
                    enablePersistentPlaylistPanel: !0,
                    tunerSettingValue: "AUTOMIX_SETTING_NORMAL"
                };
            } else if (i.startsWith("vm:")) {
                let t = i.slice(3);
                if (!t) return [];
                e = {
                    videoId: t,
                    playlistId: `RDAMVM${t}`,
                    isAudioOnly: !0,
                    enablePersistentPlaylistPanel: !0,
                    tunerSettingValue: "AUTOMIX_SETTING_NORMAL"
                };
            } else {
                if (!i.startsWith("pl:")) return [];
                let t = d(i.slice(3));
                if (!t) return [];
                e = {
                    playlistId: `RDAMPL${t}`,
                    isAudioOnly: !0,
                    enablePersistentPlaylistPanel: !0,
                    tunerSettingValue: "AUTOMIX_SETTING_NORMAL"
                };
            }
            let o = j((yield eK("next", e, t)), "playlistPanelVideoRenderer").map(J).filter((e)=>null !== e && e.id !== n);
            return !o.length && i.startsWith("pl:") ? ty(i.slice(3), t, 1) : eJ(o, t);
        })();
        if ("songs" === n) {
            let i = el(o.map(ei));
            return eN(t, i), td(i, e);
        }
        return "artists" === n ? td(el(o.flatMap((e)=>e.artists).filter((e)=>e.id).map((e)=>eo(e))), e) : "albums" === n ? td(el(o.flatMap((e)=>{
            var t;
            return (null == (t = e.album) ? void 0 : t.id) ? [
                er({
                    id: e.album.id,
                    name: e.album.name,
                    imageUrl: e.album.imageUrl || e.imageUrl,
                    artists: e.artists
                })
            ] : [];
        })), e) : [];
    })();
}), ta = eQ(function(e, t) {
    return e7(function*() {
        let i = (e.peopleId || "").trim();
        if (!i) {
            let i = [];
            if (I(t)) try {
                let e = yield eq("FEmusic_library_corpus_track_artists", t);
                i.push(...q(e).flatMap((e)=>e.artists));
            } catch (e) {}
            try {
                let e = yield eq("FEmusic_charts", t);
                i.push(...q(e).flatMap((e)=>e.artists));
            } catch (e) {}
            return td(el(i.filter((e)=>e.id).map((e)=>eo(e))), e);
        }
        let r = yield eq(i, t), n = R(r, "musicImmersiveHeaderRenderer") || R(r, "musicVisualHeaderRenderer") || {}, o = _(n.title), l = Y(n.thumbnail || n.foregroundThumbnail), a = _(n.description), u = q(r);
        if ("profile" === e.section) return o ? [
            eo({
                id: i,
                name: o,
                imageUrl: l
            }, a || void 0)
        ] : [];
        if ("artists" === e.section) return td(el(u.flatMap((e)=>e.artists).filter((e)=>e.id && e.id !== i).map((e)=>eo(e))), e);
        if ("albums" === e.section) return td(el(u.flatMap((e)=>e.albums).map((e)=>er(tt(te({}, e), {
                artists: e.artists.length ? e.artists : o ? [
                    {
                        id: i,
                        name: o
                    }
                ] : []
            })))), e);
        let s = u.flatMap((e)=>e.tracks);
        if (s.length) yield eJ(s, t);
        else {
            let e = u.find((e)=>{
                var t;
                return null == (t = e.browseId) ? void 0 : t.startsWith("VL");
            });
            (null == e ? void 0 : e.browseId) && (s = yield ty(e.browseId, t, 1));
        }
        let c = el(s.map((e)=>tt(te({}, e), {
                artists: e.artists.length ? e.artists : o ? [
                    {
                        id: i,
                        name: o
                    }
                ] : []
            })).map(ei));
        return eN(t, c), td(c, e);
    })();
}), tu = eQ(function(e, t) {
    return e7(function*() {
        let i, r = !I(t) && !!t.accessToken;
        if (!r) {
            if (!t.cookie) throw Error(Widget.i18n(!0 === eO(eT) ? "YouTube Music 登录已失效，请在模块设置的「模块操作」里点「登录 YouTube Music」重新登录" : "请在模块设置的「模块操作」里点「登录 YouTube Music」，或填写 YouTube Music Cookie 后查看个人音乐库"));
            let e = P(t.cookie);
            if (!e.cookie || !e.hasSapisid) throw Error(Widget.i18n("Cookie 格式不完整：请粘贴完整的 Cookie 请求头（含 SID 与 SAPISID），或直接粘贴 Network 面板中 browse 请求的 Copy as cURL，不能只填单个 SAPISID 值"));
        }
        let n = e.tab || "liked", o = tc(e.page);
        if (r) {
            var l, a, u, s;
            return l = n, a = o, u = e, s = t, e7(function*() {
                let e;
                if ("playlists" === l) {
                    let { playlists: e } = ea((yield eZ({
                        browseId: "FEmusic_liked_playlists"
                    }, s)));
                    return td(el(e.filter((e)=>"LM" !== e.id && "SE" !== e.id).map(en)), u);
                }
                if ("history" === l) {
                    let { tracks: e } = ea((yield eZ({
                        browseId: "FEmusic_history"
                    }, s))), t = el(e.map(ei));
                    return eN(s, t), td(t, u);
                }
                let t = `library:liked:tv:${s.language}`;
                if (1 === a) e = yield eZ({
                    browseId: "VLLM"
                }, s);
                else {
                    let i = e_(t, a);
                    if (!i) return [];
                    e = yield eZ({
                        continuation: i
                    }, s);
                }
                let { tracks: i, token: r } = ea(e);
                r && eY(s, t, a + 1, r);
                let n = el(i.map(ei));
                return eN(s, n), n;
            })();
        }
        if ("playlists" === n) return td(el(q((yield eq("FEmusic_liked_playlists", t))).flatMap((e)=>e.playlists).filter((e)=>"LM" !== e.id && "SE" !== e.id).map(en)), e);
        if ("history" === n) {
            let i = q((yield eq("FEmusic_history", t))).flatMap((e)=>e.tracks);
            yield eJ(i, t);
            let r = el(i.map(ei));
            return eN(t, r), td(r, e);
        }
        let c = `library:liked:${t.language}`;
        if (1 === o) i = yield eq("VLLM", t);
        else {
            let e = e_(c, o);
            if (!e) return [];
            i = yield eX(e, t);
        }
        let { items: d, token: p } = Z(i);
        p && eY(t, c, o + 1, p);
        let f = el((yield eJ(Q(d, "track"), t)).map(ei));
        return eN(t, f), f;
    })();
}), ts = eQ(function(e, t) {
    return e7(function*() {
        let i, r = (e.keyword || "").trim();
        if (!r) return [];
        let n = e.kind || "all", o = tc(e.page);
        if ("all" === n) {
            let e, i, n, l = `search:all:${t.language}:${r}`;
            if (1 === o) {
                let e = yield eK("search", {
                    query: r
                }, t), i = q(e), n = i.flatMap((e)=>e.tracks);
                n.length && (yield eJ(n, t));
                let o = [];
                for (let e of i){
                    for (let t of e.artists)o.push(eo(t));
                    for (let t of e.albums)o.push(er(t));
                    for (let t of e.tracks)o.push(ei(t));
                    for (let t of e.playlists)o.push(en(t));
                }
                let a = el(o);
                e$(t, l);
                let u = X(R(e, "sectionListRenderer")) || Z(e).token;
                return u && eY(t, l, 2, u), !function(e, t, i) {
                    eD(e);
                    let r = eO(ef), n = r && "object" == typeof r ? eu({}, r) : {};
                    delete n[t], n[t] = Array.from(new Set(i.filter(Boolean))).slice(0, 60);
                    let o = Object.keys(n);
                    if (o.length > 20) for (let e of o.slice(0, o.length - 20))delete n[e];
                    eM(ef, n);
                }(t, l, a.map((e)=>String(e.id))), eN(t, a), a;
            }
            let u = e_(l, o);
            if (u) e = yield eK("search", {
                continuation: u
            }, t);
            else {
                if (2 !== o) return [];
                e = yield eK("search", {
                    query: r,
                    params: a.songs
                }, t);
            }
            let { items: s, token: c } = Z(e);
            c && eY(t, l, o + 1, c);
            let d = new Set(Array.isArray(n = (i = eO(ef)) && "object" == typeof i ? i[l] : void 0) ? n.filter((e)=>"string" == typeof e) : []), p = s.filter((e)=>!d.has(e.value.id)), f = Q(p, "track");
            f.length && (yield eJ(f, t));
            let y = el(p.map((e)=>"artist" === e.kind ? eo(e.value) : "album" === e.kind ? er(e.value) : "playlist" === e.kind ? en(e.value) : ei(e.value)));
            return eN(t, y), y;
        }
        let l = a[n];
        if (!l) return [];
        let u = `search:${n}:${t.language}:${r}`, s = {
            songs: "track",
            albums: "album",
            artists: "artist",
            playlists: "playlist"
        }[n];
        if (1 === o) e$(t, u), i = yield eK("search", {
            query: r,
            params: l
        }, t);
        else {
            let e = e_(u, o);
            if (!e) return [];
            i = yield eK("search", {
                continuation: e
            }, t);
        }
        let { items: c, token: d } = Z(i);
        d && eY(t, u, o + 1, d);
        let p = Q(c, s);
        if (1 === o && !p.length) {
            let e = q((yield eK("search", {
                query: r
            }, t)));
            p = "track" === s ? e.flatMap((e)=>e.tracks) : "album" === s ? e.flatMap((e)=>e.albums) : "artist" === s ? e.flatMap((e)=>e.artists) : e.flatMap((e)=>e.playlists);
        }
        if ("track" === s) {
            let e = el((yield eJ(p, t)).map(ei));
            return eN(t, e), e;
        }
        return "album" === s ? el(p.map(er)) : "artist" === s ? el(p.map((e)=>eo(e))) : el(p.map(en));
    })();
});
function tc(e) {
    let t = Number(e);
    return Number.isFinite(t) && t >= 1 ? Math.floor(t) : 1;
}
function td(e, t, i = 20) {
    let r = Number(t.offset), n = void 0 !== t.offset && "" !== t.offset && Number.isFinite(r) && r >= 0 ? Math.floor(r) : (tc(t.page) - 1) * i;
    return e.slice(n, n + i);
}
function tp(e, t, i = "all") {
    return e7(function*() {
        let r = e.flatMap((e)=>e.tracks);
        ("all" === i || "songs" === i) && r.length && (yield eJ(r, t), eL(t, r.slice(0, 6).map((e)=>e.id)));
        let n = [];
        for (let t of e){
            if ("all" === i || "songs" === i) for (let e of t.tracks)n.push(ei(e));
            if ("all" === i || "albums" === i) for (let e of t.albums)n.push(er(e));
            if ("all" === i || "playlists" === i) for (let e of t.playlists)n.push(en(e));
            if ("artists" === i) for (let e of t.artists)n.push(eo(e));
        }
        let o = el(n);
        return eN(t, o), o;
    })();
}
function tf(e, t) {
    return e.startsWith(t) ? e.slice(t.length) : e;
}
function ty(e, t, i = 1) {
    return e7(function*() {
        let r = yield eq(`VL${d(e)}`, t), n = [], { items: o, token: l } = Z(r);
        n.push(...Q(o, "track"));
        for(let e = 1; l && e < i; e++)({ items: o, token: l } = Z((yield eX(l, t)))), n.push(...Q(o, "track"));
        return eJ(n, t);
    })();
}
function tm(e, t) {
    return e7(function*() {
        var i;
        let r = yield eZ({
            browseId: `VL${e}`
        }, t), n = _((R(r, "entityMetadataRenderer") || {}).title) || e, { tracks: o, token: l } = ea(r);
        for(let e = 1; l && e < 5; e++){
            let e = ea((yield eZ({
                continuation: l
            }, t)));
            o = o.concat(e.tracks), l = e.token;
        }
        let a = o.map(ei);
        eN(t, a);
        let u = null == (i = o[0]) ? void 0 : i.imageUrl;
        return tt(te({
            id: e,
            type: "url",
            mediaType: "playlist",
            link: g(e),
            title: n
        }, u ? {
            posterPath: u,
            coverUrl: u
        } : {}), {
            tracks: a
        });
    })();
}
function tb(e, t, i, r, n, o, l) {
    try {
        var a = e[o](l), u = a.value;
    } catch (e) {
        i(e);
        return;
    }
    a.done ? t(u) : Promise.resolve(u).then(r, n);
}
function tg(e) {
    return function() {
        var t = this, i = arguments;
        return new Promise(function(r, n) {
            var o = e.apply(t, i);
            function l(e) {
                tb(o, r, n, l, a, "next", e);
            }
            function a(e) {
                tb(o, r, n, l, a, "throw", e);
            }
            l(void 0);
        });
    };
}
WidgetMetadata = {
    id: "baranwang.music.youtube",
    title: "YouTube Music",
    description: "YouTube Music 音乐插件，支持首页推荐、排行榜、新发行、流派、电台、歌手、搜索、专辑、歌单与直接音频播放",
    author: "Baran",
    version: "0.4.2",
    site: "https://github.com/baranwang/rex-widget/tree/main/apps/youtube-music",
    requiredVersion: "0.0.7",
    contentType: "music",
    continuousPlay: !0,
    iconurl: "https://music.youtube.com/img/favicon_144.png",
    detailCacheDuration: 60,
    i18n: {
        en: {
            "YouTube Music 音乐插件，支持首页推荐、排行榜、新发行、流派、电台、歌手、搜索、专辑、歌单与直接音频播放": "YouTube Music plugin supporting Home, Charts, New Releases, Genres, Radio, Artists, Search, Albums, Playlists, and direct audio playback",
            语言: "Language",
            "YouTube Music Cookie（可选）": "YouTube Music Cookie (Optional)",
            "可选。填了就优先用 Cookie，能用个人首页推荐、关注的歌手和收听历史上报；粘贴 music.youtube.com 请求的完整 Cookie 头（或 Network 面板中 browse 请求的 Copy as cURL），不要只填单个 SAPISID 值。只想看音乐库和歌单，也可以在「模块操作」里点「登录 YouTube Music」。不登录可直接使用公开曲库。": "Optional. When set, the Cookie takes priority and unlocks your personal home feed, followed artists and listening history reporting. Paste the full Cookie request header from music.youtube.com (or Copy as cURL from a browse request in DevTools Network), not a single SAPISID value. If you only need your library and playlists, you can use “Log in to YouTube Music” under Module Actions instead. Without signing in you get the public catalog.",
            音频格式偏好: "Audio Format",
            "AAC (M4A) 兼容系统播放器与软解；Opus (WebM) 码率更高，默认通过软件解码播放": "AAC (M4A) works with both system and app players; Opus (WebM) offers higher bitrate via app decoder.",
            "AAC (M4A，兼容性最佳)": "AAC (M4A, Best Compatibility)",
            "Opus (WebM，高音质)": "Opus (WebM, Higher Quality)",
            "自动（最高码率）": "Auto (Highest Bitrate)",
            播放器偏好: "Player Preference",
            自动: "Auto",
            "系统播放器 (system)": "System Player (system)",
            "软件解码 (app)": "App Decoder (app)",
            上报收听历史: "Report Listening History",
            "填写 Cookie 后，播放歌曲时上报至 YouTube Music 历史记录以改善推荐": "When a Cookie is set, report played tracks to YouTube Music history to improve recommendations.",
            关闭: "Off",
            "开启（需登录或配置 Cookie）": "On (Requires Sign-in or Cookie)",
            首页推荐: "Home",
            个性化推荐与热门音乐: "Recommendations and featured music",
            筛选: "Filter",
            全部: "All",
            歌曲: "Songs",
            专辑: "Albums",
            歌单: "Playlists",
            页码: "Page",
            排行榜: "Charts",
            "热门榜单歌曲、歌单与歌手": "Top chart songs, playlists, and artists",
            分类: "Category",
            热门歌曲: "Top Songs",
            榜单歌单: "Chart Playlists",
            热门歌手: "Top Artists",
            新发行: "New Releases",
            "最新发布的专辑、单曲与歌单": "Newly released albums, singles, and playlists",
            新专辑: "New Albums",
            新单曲: "New Singles",
            新歌单: "New Playlists",
            流派与心情: "Moods & Genres",
            按音乐流派与心情浏览: "Browse by music moods and genres",
            "流派 ID": "Genre ID",
            分区: "Section",
            歌手: "Artists",
            偏移量: "Offset",
            电台: "Radio",
            个性电台与主题电台连播: "Personal radio and themed music stations",
            "电台 ID": "Radio ID",
            热门音乐人与歌手主页: "Popular artists and artist profiles",
            "歌手 ID": "Artist ID",
            歌手分区: "Artist Section",
            资料: "Profile",
            相似歌手: "Similar Artists",
            我的音乐库: "My Library",
            "喜欢的音乐、个人歌单与最近播放（需登录或配置 Cookie）": "Liked songs, playlists, and history (Requires Sign-in or Cookie)",
            我喜欢的音乐: "Liked Songs",
            我的歌单: "My Playlists",
            最近播放: "Recently Played",
            搜索: "Search",
            "搜索歌曲、专辑、歌手与歌单": "Search songs, albums, artists, and playlists",
            结果类型: "Result Type",
            "全部（音乐混合）": "All (Mixed Music)",
            个性电台: "Personal Radio",
            根据你最近听过的音乐持续推荐相似曲目: "Songs like what you played recently",
            "请在模块设置的「模块操作」里点「登录 YouTube Music」，或填写 YouTube Music Cookie 后查看个人音乐库": "Use “Log in to YouTube Music” under Module Actions, or set your YouTube Music Cookie, to access My Library",
            "Cookie 格式不完整：请粘贴完整的 Cookie 请求头（含 SID 与 SAPISID），或直接粘贴 Network 面板中 browse 请求的 Copy as cURL，不能只填单个 SAPISID 值": "Incomplete Cookie: paste the full Cookie request header (including SID and SAPISID) or Copy as cURL from a browse request in DevTools Network, not a single SAPISID value",
            "登录 YouTube Music": "Log in to YouTube Music",
            退出登录: "Log Out",
            "当前没有登录 YouTube Music": "Not signed in to YouTube Music",
            已退出登录: "Logged out",
            "登录状态已变化，请重试": "Your sign-in has changed. Please try again.",
            "YouTube Music 登录已失效，请在模块设置的「模块操作」里点「登录 YouTube Music」重新登录": "Your YouTube Music sign-in has expired; use “Log in to YouTube Music” under Module Actions to sign in again",
            "YouTube Music 登录续期失败，请稍后重试": "Couldn't renew your YouTube Music sign-in; please try again later",
            "YouTube Music 登录状态已失效，请更新 Cookie": "Your YouTube Music session has expired; please update your Cookie",
            无法识别的详情链接: "Unrecognized detail link",
            "YouTube 未返回有效的访问标识 (visitorData)": "YouTube returned no visitorData ID",
            "YouTube 未返回可直接播放的音频流": "YouTube returned no directly playable audio stream",
            歌词: "Lyrics",
            获取歌曲同步歌词与纯文本歌词: "Fetch synced and plain lyrics for songs",
            "YouTube Music（同步歌词）": "YouTube Music (Synced Lyrics)",
            "YouTube Music（纯文本歌词）": "YouTube Music (Plain Lyrics)"
        },
        "zh-Hant": {
            "YouTube Music 音乐插件，支持首页推荐、排行榜、新发行、流派、电台、歌手、搜索、专辑、歌单与直接音频播放": "YouTube Music 音樂插件，支援首頁推薦、排行榜、新發行、流派、電台、歌手、搜尋、專輯、歌單與直接音訊播放",
            语言: "語言",
            "YouTube Music Cookie（可选）": "YouTube Music Cookie（選填）",
            "可选。填了就优先用 Cookie，能用个人首页推荐、关注的歌手和收听历史上报；粘贴 music.youtube.com 请求的完整 Cookie 头（或 Network 面板中 browse 请求的 Copy as cURL），不要只填单个 SAPISID 值。只想看音乐库和歌单，也可以在「模块操作」里点「登录 YouTube Music」。不登录可直接使用公开曲库。": "選填。填了就優先使用 Cookie，可用個人首頁推薦、關注的歌手和收聽紀錄上報；貼上 music.youtube.com 請求的完整 Cookie 標頭（或 Network 面板中 browse 請求的 Copy as cURL），不要只填單一 SAPISID 值。只想看音樂庫和播放清單，也可以在「模組操作」裡點「登入 YouTube Music」。不登入可直接使用公開曲庫。",
            音频格式偏好: "音訊格式偏好",
            "AAC (M4A) 兼容系统播放器与软解；Opus (WebM) 码率更高，默认通过软件解码播放": "AAC (M4A) 相容系統播放器與軟解；Opus (WebM) 碼率更高，預設透過軟體解碼播放",
            "AAC (M4A，兼容性最佳)": "AAC (M4A，相容性最佳)",
            "Opus (WebM，高音质)": "Opus (WebM，高音質)",
            "自动（最高码率）": "自動（最高碼率）",
            播放器偏好: "播放器偏好",
            自动: "自動",
            "系统播放器 (system)": "系統播放器 (system)",
            "软件解码 (app)": "軟體解碼 (app)",
            上报收听历史: "上報收聽紀錄",
            "填写 Cookie 后，播放歌曲时上报至 YouTube Music 历史记录以改善推荐": "填寫 Cookie 後，播放歌曲時上報至 YouTube Music 歷史紀錄以改善推薦",
            关闭: "關閉",
            "开启（需登录或配置 Cookie）": "開啟（需登入或設定 Cookie）",
            首页推荐: "首頁推薦",
            个性化推荐与热门音乐: "個人化推薦與熱門音樂",
            筛选: "篩選",
            全部: "全部",
            歌曲: "歌曲",
            专辑: "專輯",
            歌单: "歌單",
            页码: "頁碼",
            排行榜: "排行榜",
            "热门榜单歌曲、歌单与歌手": "熱門榜單歌曲、歌單與歌手",
            分类: "分類",
            热门歌曲: "熱門歌曲",
            榜单歌单: "榜單歌單",
            热门歌手: "熱門歌手",
            新发行: "新發行",
            "最新发布的专辑、单曲与歌单": "最新發行的專輯、單曲與歌單",
            新专辑: "新專輯",
            新单曲: "新單曲",
            新歌单: "新歌單",
            流派与心情: "流派與心情",
            按音乐流派与心情浏览: "按音樂流派與心情瀏覽",
            "流派 ID": "流派 ID",
            分区: "分區",
            歌手: "歌手",
            偏移量: "偏移量",
            电台: "電台",
            个性电台与主题电台连播: "個性電台與主題電台連播",
            "电台 ID": "電台 ID",
            热门音乐人与歌手主页: "熱門音樂人與歌手主頁",
            "歌手 ID": "歌手 ID",
            歌手分区: "歌手分區",
            资料: "資料",
            相似歌手: "相似歌手",
            我的音乐库: "我的音樂庫",
            "喜欢的音乐、个人歌单与最近播放（需登录或配置 Cookie）": "喜歡的音樂、個人歌單與最近播放（需登入或設定 Cookie）",
            我喜欢的音乐: "我喜歡的音樂",
            我的歌单: "我的歌單",
            最近播放: "最近播放",
            搜索: "搜尋",
            "搜索歌曲、专辑、歌手与歌单": "搜尋歌曲、專輯、歌手與歌單",
            结果类型: "結果類型",
            "全部（音乐混合）": "全部（音樂混合）",
            个性电台: "個性電台",
            根据你最近听过的音乐持续推荐相似曲目: "根據你最近聽過的音樂持續推薦相似曲目",
            "请在模块设置的「模块操作」里点「登录 YouTube Music」，或填写 YouTube Music Cookie 后查看个人音乐库": "請在模組設定的「模組操作」裡點「登入 YouTube Music」，或填寫 YouTube Music Cookie 後查看個人音樂庫",
            "Cookie 格式不完整：请粘贴完整的 Cookie 请求头（含 SID 与 SAPISID），或直接粘贴 Network 面板中 browse 请求的 Copy as cURL，不能只填单个 SAPISID 值": "Cookie 格式不完整：請貼上完整的 Cookie 請求標頭（含 SID 與 SAPISID），或直接貼上 Network 面板中 browse 請求的 Copy as cURL，不能只填單一 SAPISID 值",
            "登录 YouTube Music": "登入 YouTube Music",
            退出登录: "登出",
            "当前没有登录 YouTube Music": "目前沒有登入 YouTube Music",
            已退出登录: "已登出",
            "登录状态已变化，请重试": "登入狀態已變更，請重試",
            "YouTube Music 登录已失效，请在模块设置的「模块操作」里点「登录 YouTube Music」重新登录": "YouTube Music 登入已失效，請在模組設定的「模組操作」裡點「登入 YouTube Music」重新登入",
            "YouTube Music 登录续期失败，请稍后重试": "YouTube Music 登入續期失敗，請稍後重試",
            "YouTube Music 登录状态已失效，请更新 Cookie": "YouTube Music 登入狀態已失效，請更新 Cookie",
            无法识别的详情链接: "無法識別的詳情連結",
            "YouTube 未返回有效的访问标识 (visitorData)": "YouTube 未回傳有效的存取識別 (visitorData)",
            "YouTube 未返回可直接播放的音频流": "YouTube 未回傳可直接播放的音訊串流",
            歌词: "歌詞",
            获取歌曲同步歌词与纯文本歌词: "取得歌曲同步歌詞與純文字歌詞",
            "YouTube Music（同步歌词）": "YouTube Music（同步歌詞）",
            "YouTube Music（纯文本歌词）": "YouTube Music（純文字歌詞）"
        }
    },
    globalParams: [
        {
            name: "language",
            title: "语言",
            type: "language"
        },
        {
            name: "cookie",
            title: "YouTube Music Cookie（可选）",
            description: "可选。填了就优先用 Cookie，能用个人首页推荐、关注的歌手和收听历史上报；粘贴 music.youtube.com 请求的完整 Cookie 头（或 Network 面板中 browse 请求的 Copy as cURL），不要只填单个 SAPISID 值。只想看音乐库和歌单，也可以在「模块操作」里点「登录 YouTube Music」。不登录可直接使用公开曲库。",
            type: "input",
            value: ""
        },
        {
            name: "audioFormat",
            title: "音频格式偏好",
            description: "AAC (M4A) 兼容系统播放器与软解；Opus (WebM) 码率更高，默认通过软件解码播放",
            type: "enumeration",
            value: "aac",
            enumOptions: [
                {
                    title: "AAC (M4A，兼容性最佳)",
                    value: "aac"
                },
                {
                    title: "Opus (WebM，高音质)",
                    value: "opus"
                },
                {
                    title: "自动（最高码率）",
                    value: "best"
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
                    title: "自动",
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
        },
        {
            name: "reportHistory",
            title: "上报收听历史",
            description: "填写 Cookie 后，播放歌曲时上报至 YouTube Music 历史记录以改善推荐",
            type: "enumeration",
            value: "false",
            enumOptions: [
                {
                    title: "关闭",
                    value: "false"
                },
                {
                    title: "开启（需登录或配置 Cookie）",
                    value: "true"
                }
            ]
        }
    ],
    globalActions: [
        {
            id: "login",
            title: "登录 YouTube Music",
            functionName: "loginYoutube"
        },
        {
            id: "logout",
            title: "退出登录",
            functionName: "logoutYoutube"
        }
    ],
    modules: [
        {
            id: "home",
            title: "首页推荐",
            subtitle: "个性化推荐与热门音乐",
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
                            title: "歌曲",
                            value: "songs"
                        },
                        {
                            title: "专辑",
                            value: "albums"
                        },
                        {
                            title: "歌单",
                            value: "playlists"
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
            id: "charts",
            title: "排行榜",
            subtitle: "热门榜单歌曲、歌单与歌手",
            type: "video",
            functionName: "loadCharts",
            cacheDuration: 3600,
            params: [
                {
                    name: "category",
                    title: "分类",
                    type: "enumeration",
                    value: "all",
                    enumOptions: [
                        {
                            title: "全部",
                            value: "all"
                        },
                        {
                            title: "热门歌曲",
                            value: "songs"
                        },
                        {
                            title: "榜单歌单",
                            value: "playlists"
                        },
                        {
                            title: "热门歌手",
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
        },
        {
            id: "newReleases",
            title: "新发行",
            subtitle: "最新发布的专辑、单曲与歌单",
            type: "video",
            functionName: "loadNewReleases",
            cacheDuration: 3600,
            params: [
                {
                    name: "category",
                    title: "分类",
                    type: "enumeration",
                    value: "all",
                    enumOptions: [
                        {
                            title: "全部",
                            value: "all"
                        },
                        {
                            title: "新专辑",
                            value: "albums"
                        },
                        {
                            title: "新单曲",
                            value: "songs"
                        },
                        {
                            title: "新歌单",
                            value: "playlists"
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
            id: "musicGenres",
            title: "流派与心情",
            subtitle: "按音乐流派与心情浏览",
            type: "video",
            functionName: "loadGenres",
            cacheDuration: 3600,
            params: [
                {
                    name: "genreId",
                    title: "流派 ID",
                    type: "input"
                },
                {
                    name: "section",
                    title: "分区",
                    type: "enumeration",
                    enumOptions: [
                        {
                            title: "专辑",
                            value: "albums"
                        },
                        {
                            title: "歌曲",
                            value: "songs"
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
            id: "musicRadios",
            title: "电台",
            subtitle: "个性电台与主题电台连播",
            type: "video",
            functionName: "loadRadios",
            cacheDuration: 300,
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
            subtitle: "热门音乐人与歌手主页",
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
            id: "library",
            title: "我的音乐库",
            subtitle: "喜欢的音乐、个人歌单与最近播放（需登录或配置 Cookie）",
            type: "video",
            functionName: "loadLibrary",
            cacheDuration: 120,
            params: [
                {
                    name: "tab",
                    title: "分类",
                    type: "enumeration",
                    value: "liked",
                    enumOptions: [
                        {
                            title: "我喜欢的音乐",
                            value: "liked"
                        },
                        {
                            title: "我的歌单",
                            value: "playlists"
                        },
                        {
                            title: "最近播放",
                            value: "history"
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
            id: "loadSubtitle",
            title: "歌词",
            subtitle: "获取歌曲同步歌词与纯文本歌词",
            type: "subtitle",
            functionName: "loadSubtitle",
            params: []
        }
    ],
    search: {
        id: "search",
        title: "搜索",
        subtitle: "搜索歌曲、专辑、歌手与歌单",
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
                    },
                    {
                        title: "歌单",
                        value: "playlists"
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
}, loginYoutube = ()=>tg(function*() {
        yield Widget.openWebView({
            url: i,
            title: Widget.i18n("登录 YouTube Music")
        });
    })(), logoutYoutube = ()=>tg(function*() {
        return eI() ? (eA(ev), eA(eT), eE(ej()), {
            message: Widget.i18n("已退出登录"),
            refresh: !0
        }) : {
            message: Widget.i18n("当前没有登录 YouTube Music")
        };
    })(), loadHome = (e)=>tg(function*() {
        return ti(e);
    })(), loadCharts = (e)=>tg(function*() {
        return tr(e);
    })(), loadNewReleases = (e)=>tg(function*() {
        return tn(e);
    })(), loadGenres = (e)=>tg(function*() {
        return to(e);
    })(), loadRadios = (e)=>tg(function*() {
        return tl(e);
    })(), loadArtists = (e)=>tg(function*() {
        return ta(e);
    })(), loadLibrary = (e)=>tg(function*() {
        return tu(e);
    })(), loadSubtitle = (e)=>tg(function*() {
        return e5(e);
    })(), search = (e)=>tg(function*() {
        return ts(e);
    })(), loadDetail = (i)=>tg(function*() {
        return e7(function*() {
            let r = h(i);
            if (!r) throw Error(`${Widget.i18n("无法识别的详情链接")}: ${i}`);
            return ez(void 0, (i)=>{
                var a, u, c;
                return "song" === r.kind ? (a = r.id, e7(function*() {
                    var r, u, c;
                    let d, f = (d = eO(eb)) && "object" == typeof d && null != (r = d[a]) ? r : null, y = yield eF(function*() {
                        let t, r = function(e, t, i = Date.now()) {
                            let r = eO(ey);
                            if (!r || "object" != typeof r) return null;
                            let n = r[`${e}:${t}`];
                            return !n || "string" != typeof n.url || "number" != typeof n.cachedAt || i - n.cachedAt > 3600000 || !function(e, t) {
                                let i = function(e, t) {
                                    let i = e.indexOf("?");
                                    if (i < 0) return null;
                                    let r = e.indexOf("#", i);
                                    for (let n of (r >= 0 ? e.slice(i + 1, r) : e.slice(i + 1)).split("&")){
                                        if (!n) continue;
                                        let e = n.indexOf("=");
                                        if (decodeURIComponent(e >= 0 ? n.slice(0, e) : n) === t) return e >= 0 ? decodeURIComponent(n.slice(e + 1)) : "";
                                    }
                                    return null;
                                }(e, "expire");
                                if (!i) return !0;
                                let r = Number(i);
                                return !Number.isFinite(r) || r <= 0 || r - 300 > t / 1000;
                            }(n.url, i) ? null : n;
                        }(a, i.audioFormat);
                        if (r) return r;
                        let n = I(i), u = [
                            {
                                client: "visionos",
                                authenticated: !1
                            },
                            ...n ? [
                                {
                                    client: "visionos",
                                    authenticated: !0
                                }
                            ] : [],
                            {
                                client: "ios",
                                authenticated: !1,
                                refreshVisitor: !0
                            },
                            ...n ? [
                                {
                                    client: "ios",
                                    authenticated: !0
                                }
                            ] : []
                        ], s = yield e0(i);
                        for (let r of u){
                            r.refreshVisitor && (eA(ed), s = yield e0(i, !0));
                            try {
                                let t = yield function(t, i, r, n, a = !1) {
                                    return eF(function*() {
                                        var u, s;
                                        let c = "visionos" === r ? function(t, i = !0) {
                                            return e({
                                                client: {
                                                    clientName: "VISIONOS",
                                                    clientVersion: "1.02",
                                                    deviceMake: "Apple",
                                                    deviceModel: "RealityDevice17,1",
                                                    userAgent: o,
                                                    osName: "visionOS",
                                                    osVersion: "26.5.23O471",
                                                    visitorData: t
                                                },
                                                headers: {
                                                    "user-agent": o,
                                                    "x-goog-visitor-id": t,
                                                    "x-youtube-client-name": "101",
                                                    "x-youtube-client-version": "1.02"
                                                }
                                            }, i ? {
                                                anonymous: !0
                                            } : {});
                                        }(n, !a) : function(t, i = !0) {
                                            return e({
                                                client: {
                                                    clientName: "IOS",
                                                    clientVersion: "20.10.4",
                                                    deviceMake: "Apple",
                                                    deviceModel: "iPhone16,2",
                                                    osName: "iPhone",
                                                    osVersion: "18.3.2.22D82",
                                                    visitorData: t
                                                },
                                                headers: {
                                                    "user-agent": l,
                                                    "x-goog-visitor-id": t
                                                }
                                            }, i ? {
                                                anonymous: !0
                                            } : {});
                                        }(n, !a), d = yield eK("player", {
                                            videoId: t,
                                            contentCheckOk: !0,
                                            racyCheckOk: !0
                                        }, i, c), p = d.playabilityStatus;
                                        if ((null == p ? void 0 : p.status) !== "OK") throw Error((null == p ? void 0 : p.reason) || `YouTube playability status: ${(null == p ? void 0 : p.status) || "UNKNOWN"}`);
                                        let f = function(e, t) {
                                            let i = (e || []).filter((e)=>{
                                                var t;
                                                return !!(null == (t = e.mimeType) ? void 0 : t.startsWith("audio/")) && !!e.url && !e.isDrc && (!e.audioTrack || !1 !== e.audioTrack.audioIsDefault);
                                            });
                                            if (!i.length) return null;
                                            let r = (e)=>{
                                                let t = null;
                                                for (let i of e)(!t || (i.bitrate || 0) > (t.bitrate || 0)) && (t = i);
                                                return t;
                                            };
                                            return "aac" === t ? r(i.filter((e)=>{
                                                var t;
                                                return null == (t = e.mimeType) ? void 0 : t.startsWith("audio/mp4");
                                            })) || r(i) : "opus" === t && r(i.filter((e)=>{
                                                var t;
                                                return null == (t = e.mimeType) ? void 0 : t.startsWith("audio/webm");
                                            })) || r(i);
                                        }(null == (u = d.streamingData) ? void 0 : u.adaptiveFormats, i.audioFormat), y = "string" == typeof (null == (s = d.streamingData) ? void 0 : s.hlsManifestUrl) ? d.streamingData.hlsManifestUrl.trim() : "", m = (null == f ? void 0 : f.url) || y, b = (null == f ? void 0 : f.mimeType) || (y ? "application/x-mpegURL" : "");
                                        if (!m || !b) throw Error(Widget.i18n("YouTube 未返回可直接播放的音频流"));
                                        let g = d.videoDetails, h = (null == g ? void 0 : g.lengthSeconds) ? Number(g.lengthSeconds) : 0;
                                        return eH({
                                            url: m,
                                            mimeType: b,
                                            bitrate: (null == f ? void 0 : f.bitrate) || 0,
                                            headers: {
                                                "User-Agent": "ios" === r ? l : o
                                            }
                                        }, Number.isFinite(h) && h > 0 ? {
                                            duration: h
                                        } : {}, (null == g ? void 0 : g.title) ? {
                                            title: g.title
                                        } : {}, (null == g ? void 0 : g.author) ? {
                                            author: g.author.replace(/\s*-\s*Topic$/i, "")
                                        } : {}, (null == g ? void 0 : g.channelId) ? {
                                            channelId: g.channelId
                                        } : {}, (null == g ? void 0 : g.thumbnail) ? {
                                            coverUrl: Y(g.thumbnail)
                                        } : {});
                                    })();
                                }(a, i, r.client, s, r.authenticated);
                                return !function(e, t, i, r = Date.now()) {
                                    eD(e);
                                    let n = eO(ey), o = n && "object" == typeof n ? eu({}, n) : {}, l = `${t}:${e.audioFormat}`;
                                    delete o[l], o[l] = es(eu({}, i), {
                                        cachedAt: r
                                    });
                                    let a = Object.keys(o);
                                    if (a.length > 40) for (let e of a.slice(0, a.length - 40))delete o[e];
                                    eM(ey, o);
                                }(i, a, t), eV(eH({}, t), {
                                    cachedAt: Date.now()
                                });
                            } catch (e) {
                                eD(i), void 0 === t && (t = e), console.warn(`${r.client.toUpperCase()}${r.authenticated ? " (cookie)" : ""} player failed for ${a}:`, e instanceof Error ? e.message : String(e));
                            }
                        }
                        throw t;
                    })();
                    eD(i), a && eM(eg, a), eF(function*() {
                        if (i.reportHistory && I(i)) try {
                            var e, r, o;
                            let l, u = null == (r = (yield eK("player", {
                                videoId: a,
                                playbackContext: {
                                    contentPlaybackContext: {}
                                }
                            }, i, s(i.language), 8)).playbackTracking) || null == (e = r.videostatsPlaybackUrl) ? void 0 : e.baseUrl;
                            if (!u) return;
                            let c = (l = /^(https:\/\/([^/?#:]+)(?::\d+)?)(?:[/?#]|$)/i.exec((u || "").trim())) ? {
                                origin: l[1],
                                hostname: l[2].toLowerCase()
                            } : null;
                            if (!c || (o = c.hostname, !/(^|\.)youtube\.com$/i.test(o))) return;
                            let d = function(e, t) {
                                let i = e.indexOf("#"), r = i >= 0 ? e.slice(i) : "", n = i >= 0 ? e.slice(0, i) : e, o = n.indexOf("?"), l = o >= 0 ? n.slice(0, o) : n, a = o >= 0 ? n.slice(o + 1) : "", u = [], s = new Map();
                                if (a) for (let e of a.split("&")){
                                    if (!e) continue;
                                    let t = e.indexOf("="), i = decodeURIComponent(t >= 0 ? e.slice(0, t) : e), r = t >= 0 ? decodeURIComponent(e.slice(t + 1)) : "";
                                    s.has(i) ? u[s.get(i)] = [
                                        i,
                                        r
                                    ] : (s.set(i, u.length), u.push([
                                        i,
                                        r
                                    ]));
                                }
                                for (let [e, i] of Object.entries(t))s.has(e) ? u[s.get(e)] = [
                                    e,
                                    i
                                ] : (s.set(e, u.length), u.push([
                                    e,
                                    i
                                ]));
                                let c = u.map(([e, t])=>`${encodeURIComponent(e)}=${encodeURIComponent(t)}`).join("&");
                                return c ? `${l}?${c}${r}` : `${l}${r}`;
                            }(u, {
                                ver: "2",
                                c: "WEB_REMIX",
                                cpn: function() {
                                    let e = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_", t = "";
                                    for(let i = 0; i < 16; i++)t += e[Math.floor(Math.random() * e.length)];
                                    return t;
                                }()
                            });
                            eD(i), yield Widget.http.request({
                                url: d,
                                method: "GET",
                                headers: eH({
                                    "user-agent": n,
                                    referer: `${t}/`
                                }, C(i, !1, c.origin)),
                                timeout: 8,
                                decodable: !1
                            });
                        } catch (e) {
                            console.warn(`reporting playback for ${a} failed:`, e instanceof Error ? e.message : String(e));
                        }
                    })();
                    let m = y.duration || (null == f ? void 0 : f.duration) || 0, b = m > 0 ? U(m) : null == f ? void 0 : f.durationText, g = (null == f ? void 0 : f.posterPath) || (null == f ? void 0 : f.coverUrl) || y.coverUrl, h = (null == f ? void 0 : f.peoples) || (y.channelId && y.author ? [
                        {
                            id: y.channelId,
                            title: y.author,
                            role: "歌手"
                        }
                    ] : void 0), v = (u = i.playerType, c = y.mimeType, "system" === u || "app" === u ? u : c.startsWith("audio/webm") ? "app" : void 0);
                    return te(tt(te({
                        id: a,
                        type: "url",
                        mediaType: "song",
                        link: `${p}${a}`,
                        title: (null == f ? void 0 : f.title) || y.title || a
                    }, (null == f ? void 0 : f.subtitle) || y.author ? {
                        subtitle: (null == f ? void 0 : f.subtitle) || y.author
                    } : {}, g ? {
                        posterPath: g,
                        coverUrl: g
                    } : {}, m > 0 ? te({
                        duration: m
                    }, b ? {
                        durationText: b
                    } : {}) : {}, (null == h ? void 0 : h.length) ? {
                        peoples: h
                    } : {}), {
                        videoUrl: y.url,
                        customHeaders: y.headers
                    }), v ? {
                        playerType: v
                    } : {});
                })()) : "album" === r.kind ? (u = r.id, e7(function*() {
                    var e;
                    let t = yield eq(u, i), r = ee(t), n = r.straplineTextOne && "object" == typeof r.straplineTextOne && r.straplineTextOne.runs || [], o = r.subtitle && "object" == typeof r.subtitle && r.subtitle.runs || [], l = F([
                        ...n,
                        ...o
                    ]), a = _(r.title) || u, s = Y(r.thumbnail), c = null == (e = _(r.subtitle).match(/\b\d{4}\b/)) ? void 0 : e[0], d = _(R(r.description, "description") || r.description), p = R(t, "musicShelfRenderer"), y = Q(z(null == p ? void 0 : p.contents), "track").map((e)=>tt(te({}, e), {
                            artists: e.artists.length ? e.artists : l.artists,
                            album: {
                                id: u,
                                name: a,
                                imageUrl: s
                            },
                            imageUrl: e.imageUrl || s
                        })), m = (yield eJ(y, i)).map(ei);
                    eN(i, m);
                    let b = el(q(t).flatMap((e)=>e.albums).filter((e)=>e.id !== u).map(er)), g = et(l.artists), h = l.artists.map((e)=>e.name).filter(Boolean).join(" / ");
                    return te(tt(te({
                        id: u,
                        type: "url",
                        mediaType: "album",
                        link: `${f}${u}`,
                        title: a
                    }, h ? {
                        subtitle: h
                    } : {}, s ? {
                        posterPath: s,
                        coverUrl: s
                    } : {}, c ? {
                        releaseDate: c
                    } : {}, d ? {
                        description: d
                    } : {}, g ? {
                        peoples: g
                    } : {}), {
                        tracks: m
                    }), b.length ? {
                        relatedItems: b
                    } : {});
                })()) : (c = r.id, e7(function*() {
                    let e = d(c), t = !I(i) && !!i.accessToken;
                    if (t && "LM" === e) return tm(e, i);
                    try {
                        var r, n, o;
                        let l = yield (n = e, o = i, e7(function*() {
                            let e = yield eq(`VL${n}`, o), t = ee(e), i = _(t.title) || n, r = Y(t.thumbnail), l = _(t.straplineTextOne), a = _(R(t.description, "description") || t.description), u = [], { items: s, token: c } = Z(e);
                            u.push(...Q(s, "track"));
                            for(let e = 1; c && e < 5; e++)({ items: s, token: c } = Z((yield eX(c, o)))), u.push(...Q(s, "track"));
                            let d = (yield eJ(u, o)).map(ei);
                            return eN(o, d), tt(te({
                                id: n,
                                type: "url",
                                mediaType: "playlist",
                                link: g(n),
                                title: i
                            }, l ? {
                                subtitle: l
                            } : {}, r ? {
                                posterPath: r,
                                coverUrl: r
                            } : {}, a ? {
                                description: a
                            } : {}), {
                                tracks: d
                            });
                        })());
                        if (!t || (null == (r = l.tracks) ? void 0 : r.length)) return l;
                    } catch (e) {
                        if (!t) throw e;
                    }
                    return tm(e, i);
                })());
            });
        })();
    })();
