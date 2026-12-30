let e = "https://music.163.com", t = "e82ckenh8dichen8", i = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36", r = {
    osver: "Microsoft-Windows-10-Professional-build-19045-64bit",
    os: "pc",
    appver: "3.1.29.205117",
    versioncode: "140",
    resolution: "1920x1080",
    channel: "netease"
}, l = {
    osver: "15.5",
    os: "osx",
    appver: "3.1.10.5100",
    versioncode: "140",
    resolution: "1920x1080",
    channel: "netease"
}, a = {
    osver: "14",
    os: "android",
    appver: "9.5.61",
    versioncode: "9005061",
    resolution: "1080x2400",
    channel: "xiaomi"
}, n = `Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Safari/537.36 Chrome/91.0.4472.164 NeteaseMusicDesktop/${r.appver}`, o = [
    "standard",
    "higher",
    "exhigh",
    "lossless",
    "hires",
    "jyeffect",
    "sky",
    "dolby",
    "vivid",
    "jymaster"
], s = {
    standard: 128000,
    higher: 192000,
    exhigh: 320000,
    lossless: 999000,
    hires: 999000,
    jyeffect: 999000,
    sky: 999000,
    dolby: 999000,
    vivid: 999000,
    jymaster: 999000
};
function u(e) {
    return "lossless" === e || "hires" === e || "jyeffect" === e || "sky" === e || "dolby" === e || "jymaster" === e;
}
let d = {
    ALL: 0,
    ZH: 7,
    EA: 96,
    KR: 16,
    JP: 8
}, c = {
    ALL: -1,
    ZH: 7,
    EA: 96,
    JP: 8,
    KR: 16,
    OTHER: 0
}, p = {
    ALL: -1,
    MALE: 1,
    FEMALE: 2,
    BAND: 3
}, f = {
    ZH: 1,
    EA: 2,
    KR: 3,
    JP: 4
}, m = {
    songs: 1,
    albums: 10,
    artists: 100,
    playlists: 1000,
    lyrics: 1006,
    dj: 1009
}, y = [
    {
        id: "华语",
        title: "华语",
        subtitle: "语种",
        artistArea: "ZH"
    },
    {
        id: "欧美",
        title: "欧美",
        subtitle: "语种",
        artistArea: "EA"
    },
    {
        id: "日语",
        title: "日语",
        subtitle: "语种",
        artistArea: "JP"
    },
    {
        id: "韩语",
        title: "韩语",
        subtitle: "语种",
        artistArea: "KR"
    },
    {
        id: "粤语",
        title: "粤语",
        subtitle: "语种",
        artistArea: "ZH"
    },
    {
        id: "流行",
        title: "流行",
        subtitle: "风格",
        styleTagId: "1000"
    },
    {
        id: "摇滚",
        title: "摇滚",
        subtitle: "风格",
        styleTagId: "1008"
    },
    {
        id: "民谣",
        title: "民谣",
        subtitle: "风格",
        styleTagId: "1003"
    },
    {
        id: "电子",
        title: "电子",
        subtitle: "风格",
        styleTagId: "1015"
    },
    {
        id: "说唱",
        title: "说唱",
        subtitle: "风格",
        styleTagId: "1017"
    },
    {
        id: "轻音乐",
        title: "轻音乐",
        subtitle: "风格",
        styleTagId: "1006"
    },
    {
        id: "爵士",
        title: "爵士",
        subtitle: "风格",
        styleTagId: "1011"
    },
    {
        id: "古典",
        title: "古典",
        subtitle: "风格",
        styleTagId: "1022"
    },
    {
        id: "古风",
        title: "古风",
        subtitle: "风格",
        styleTagId: "10119"
    },
    {
        id: "R&B/Soul",
        title: "R&B/Soul",
        subtitle: "风格",
        styleTagId: "1028"
    },
    {
        id: "ACG",
        title: "ACG",
        subtitle: "主题",
        styleTagId: "1252"
    },
    {
        id: "影视原声",
        title: "影视原声",
        subtitle: "主题",
        styleTagId: "1010"
    },
    {
        id: "游戏",
        title: "游戏",
        subtitle: "主题"
    },
    {
        id: "怀旧",
        title: "怀旧",
        subtitle: "情感"
    },
    {
        id: "治愈",
        title: "治愈",
        subtitle: "情感"
    },
    {
        id: "夜晚",
        title: "夜晚",
        subtitle: "场景"
    },
    {
        id: "学习",
        title: "学习",
        subtitle: "场景"
    },
    {
        id: "运动",
        title: "运动",
        subtitle: "场景"
    },
    {
        id: "驾车",
        title: "驾车",
        subtitle: "场景"
    }
], g = "ncm:song:", v = "ncm:album:", h = "ncm:playlist:", b = "ncm:dj:", A = "ncm:hot:", k = "ncm:genre:", P = "ncm:radio:";
function S(e) {
    return `${g}${e}`;
}
function I(e) {
    return `${h}${e}`;
}
function C(e) {
    return `${b}${e}`;
}
function U(e) {
    return `${A}${encodeURIComponent(e.trim())}`;
}
function w(e) {
    return `${k}${e}`;
}
function T(e) {
    return `${P}${e}`;
}
function M(e) {
    return /^\d{1,20}$/.test(e);
}
function O(e) {
    let t = (e || "").trim();
    if (!t) return null;
    if (t.startsWith(g)) {
        let e = t.slice(g.length).trim();
        return M(e) ? {
            kind: "song",
            id: e
        } : null;
    }
    if (t.startsWith(v)) {
        let e = t.slice(v.length).trim();
        return M(e) ? {
            kind: "album",
            id: e
        } : null;
    }
    if (t.startsWith(h)) {
        let e = t.slice(h.length).trim();
        return M(e) ? {
            kind: "playlist",
            id: e
        } : null;
    }
    if (t.startsWith(b)) {
        let e = t.slice(b.length).trim();
        return M(e) ? {
            kind: "dj",
            id: e
        } : null;
    }
    if (t.startsWith(A)) {
        let e = t.slice(A.length).trim();
        if (!e) return null;
        try {
            let t = decodeURIComponent(e).trim();
            return t ? {
                kind: "hot",
                keyword: t
            } : null;
        } catch (t) {
            return {
                kind: "hot",
                keyword: e
            };
        }
    }
    let i = /music\.163\.com\/(?:#\/)?(song|album|playlist|djradio|radio)\?[^#]*\bid=(\d{1,20})\b/i.exec(t);
    if ((null == i ? void 0 : i[1]) && i[2]) {
        let e = i[1].toLowerCase();
        return {
            kind: "djradio" === e || "radio" === e ? "dj" : e,
            id: i[2]
        };
    }
    return null;
}
function j(e) {
    if ("string" != typeof e) return;
    let t = e.trim();
    if (t) {
        if (t.startsWith("https://")) return t;
        if (t.startsWith("http://")) return `https://${t.slice(7)}`;
    }
}
function N(e, t = 500) {
    let i = j(e);
    if (!i) return;
    if (!/^https:\/\/p\d+\.music\.126\.net\//i.test(i) || /[?&]param=/i.test(i)) return i;
    let r = /[?&]imageView=/i.test(i) ? i.split("?")[0] : i, l = r.includes("?") ? "&" : "?";
    return `${r}${l}param=${t}y${t}`;
}
let $ = [
    "MUSIC_U",
    "__csrf",
    "NMTID"
];
function E(e) {
    return e.replace(/'\\''/g, "'").trim();
}
function D(e) {
    return e.replace(/\\(["\\])/g, "$1").trim();
}
function L(e) {
    return Object.entries(e).filter(([e, t])=>!!(e && t)).map(([e, t])=>`${e}=${t}`).join("; ");
}
function R(e) {
    let t = (e || "").trim();
    if (!t) return {
        cookieHeader: "",
        cookies: {},
        hasMusicU: !1
    };
    let i = t;
    /(?:^|\s)(?:curl\s+\^"|(?:-H|--header|-b|--cookie)\s+\^")/i.test(i) && (i = i.replace(/\^\r?\n/g, " ").replace(/\^([\s\S])/g, "$1"));
    let r = "", l = /(?:^|[\s\\])(?:-b|--cookie)\s+'((?:[^']|'\\'')*)'/.exec(i);
    if ((null == l ? void 0 : l[1]) && (r = E(l[1])), !r) {
        let e = /(?:^|[\s\\])(?:-b|--cookie)\s+"((?:[^"\\]|\\.)*)"/.exec(i);
        (null == e ? void 0 : e[1]) && (r = D(e[1]));
    }
    if (r || (r = function(e, t) {
        let i = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), r = RegExp(`(?:^|[\\s\\\\])(?:-H|--header)\\s+'${i}:\\s*((?:[^']|'\\\\'')*)'`, "i").exec(e);
        if (null == r ? void 0 : r[1]) return E(r[1]);
        let l = RegExp(`(?:^|[\\s\\\\])(?:-H|--header)\\s+"${i}:\\s*((?:[^"\\\\]|\\\\.)*)"`, "i").exec(e);
        if (null == l ? void 0 : l[1]) return D(l[1]);
        let a = RegExp(`"${i}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`, "i").exec(e);
        if (null == a ? void 0 : a[1]) return D(a[1]);
        let n = RegExp(`^\\s*${i}:\\s*(.+)$`, "im").exec(e);
        return (null == n ? void 0 : n[1]) ? n[1].trim() : "";
    }(i, "cookie")), !r && !/^\s*(?:curl\s+|fetch\s*\()/i.test(i)) {
        let e = i.replace(/\r?\n+/g, "; ").trim();
        r = !e.includes("=") && !e.includes(";") && /^[A-Za-z0-9._-]{32,}$/.test(e) ? `MUSIC_U=${e}` : e;
    }
    let a = function(e) {
        let t = {};
        if (!e) return t;
        for (let i of e.split(";")){
            let e = i.indexOf("=");
            if (e <= 0) continue;
            let r = i.slice(0, e).trim(), l = i.slice(e + 1).trim();
            !r || !l || /[\r\n]/.test(r) || /[\r\n]/.test(l) || (t[r] = l);
        }
        return t;
    }(r);
    return {
        cookieHeader: L(a),
        cookies: a,
        hasMusicU: !!a.MUSIC_U
    };
}
function W(e) {
    let t = [];
    for(let i = 0; i < e.length; i++){
        let r = e.charCodeAt(i);
        if (r >= 0xd800 && r <= 0xdbff && i + 1 < e.length) {
            let t = e.charCodeAt(i + 1);
            t >= 0xdc00 && t <= 0xdfff && (r = 0x10000 + (r - 0xd800 << 10) + (t - 0xdc00), i++);
        }
        r < 0x80 ? t.push(r) : r < 0x800 ? t.push(0xc0 | r >> 6, 0x80 | 0x3f & r) : r < 0x10000 ? t.push(0xe0 | r >> 12, 0x80 | r >> 6 & 0x3f, 0x80 | 0x3f & r) : t.push(0xf0 | r >> 18, 0x80 | r >> 12 & 0x3f, 0x80 | r >> 6 & 0x3f, 0x80 | 0x3f & r);
    }
    return new Uint8Array(t);
}
let _ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", V = [
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    7,
    12,
    17,
    22,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    5,
    9,
    14,
    20,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    4,
    11,
    16,
    23,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21,
    6,
    10,
    15,
    21
], x = Array.from({
    length: 64
}, (e, t)=>Math.floor(0x100000000 * Math.abs(Math.sin(t + 1))) >>> 0);
function H(e) {
    let t = "";
    for(let i = 0; i < 4; i++)t += (e >>> 8 * i & 0xff).toString(16).padStart(2, "0");
    return t;
}
let F = new Uint8Array([
    0x63,
    0x7c,
    0x77,
    0x7b,
    0xf2,
    0x6b,
    0x6f,
    0xc5,
    0x30,
    0x01,
    0x67,
    0x2b,
    0xfe,
    0xd7,
    0xab,
    0x76,
    0xca,
    0x82,
    0xc9,
    0x7d,
    0xfa,
    0x59,
    0x47,
    0xf0,
    0xad,
    0xd4,
    0xa2,
    0xaf,
    0x9c,
    0xa4,
    0x72,
    0xc0,
    0xb7,
    0xfd,
    0x93,
    0x26,
    0x36,
    0x3f,
    0xf7,
    0xcc,
    0x34,
    0xa5,
    0xe5,
    0xf1,
    0x71,
    0xd8,
    0x31,
    0x15,
    0x04,
    0xc7,
    0x23,
    0xc3,
    0x18,
    0x96,
    0x05,
    0x9a,
    0x07,
    0x12,
    0x80,
    0xe2,
    0xeb,
    0x27,
    0xb2,
    0x75,
    0x09,
    0x83,
    0x2c,
    0x1a,
    0x1b,
    0x6e,
    0x5a,
    0xa0,
    0x52,
    0x3b,
    0xd6,
    0xb3,
    0x29,
    0xe3,
    0x2f,
    0x84,
    0x53,
    0xd1,
    0x00,
    0xed,
    0x20,
    0xfc,
    0xb1,
    0x5b,
    0x6a,
    0xcb,
    0xbe,
    0x39,
    0x4a,
    0x4c,
    0x58,
    0xcf,
    0xd0,
    0xef,
    0xaa,
    0xfb,
    0x43,
    0x4d,
    0x33,
    0x85,
    0x45,
    0xf9,
    0x02,
    0x7f,
    0x50,
    0x3c,
    0x9f,
    0xa8,
    0x51,
    0xa3,
    0x40,
    0x8f,
    0x92,
    0x9d,
    0x38,
    0xf5,
    0xbc,
    0xb6,
    0xda,
    0x21,
    0x10,
    0xff,
    0xf3,
    0xd2,
    0xcd,
    0x0c,
    0x13,
    0xec,
    0x5f,
    0x97,
    0x44,
    0x17,
    0xc4,
    0xa7,
    0x7e,
    0x3d,
    0x64,
    0x5d,
    0x19,
    0x73,
    0x60,
    0x81,
    0x4f,
    0xdc,
    0x22,
    0x2a,
    0x90,
    0x88,
    0x46,
    0xee,
    0xb8,
    0x14,
    0xde,
    0x5e,
    0x0b,
    0xdb,
    0xe0,
    0x32,
    0x3a,
    0x0a,
    0x49,
    0x06,
    0x24,
    0x5c,
    0xc2,
    0xd3,
    0xac,
    0x62,
    0x91,
    0x95,
    0xe4,
    0x79,
    0xe7,
    0xc8,
    0x37,
    0x6d,
    0x8d,
    0xd5,
    0x4e,
    0xa9,
    0x6c,
    0x56,
    0xf4,
    0xea,
    0x65,
    0x7a,
    0xae,
    0x08,
    0xba,
    0x78,
    0x25,
    0x2e,
    0x1c,
    0xa6,
    0xb4,
    0xc6,
    0xe8,
    0xdd,
    0x74,
    0x1f,
    0x4b,
    0xbd,
    0x8b,
    0x8a,
    0x70,
    0x3e,
    0xb5,
    0x66,
    0x48,
    0x03,
    0xf6,
    0x0e,
    0x61,
    0x35,
    0x57,
    0xb9,
    0x86,
    0xc1,
    0x1d,
    0x9e,
    0xe1,
    0xf8,
    0x98,
    0x11,
    0x69,
    0xd9,
    0x8e,
    0x94,
    0x9b,
    0x1e,
    0x87,
    0xe9,
    0xce,
    0x55,
    0x28,
    0xdf,
    0x8c,
    0xa1,
    0x89,
    0x0d,
    0xbf,
    0xe6,
    0x42,
    0x68,
    0x41,
    0x99,
    0x2d,
    0x0f,
    0xb0,
    0x54,
    0xbb,
    0x16
]), q = [
    0x01,
    0x02,
    0x04,
    0x08,
    0x10,
    0x20,
    0x40,
    0x80,
    0x1b,
    0x36
];
function B(e) {
    return (e << 1 ^ (0x80 & e ? 0x1b : 0)) & 0xff;
}
function z(e) {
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
function J(e, t) {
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
function K(e) {
    return null !== e && "object" == typeof e && !Array.isArray(e);
}
function G(e) {
    return "string" == typeof e ? /^\d+$/.test(e.trim()) ? e.trim() : "" : "number" == typeof e && Number.isFinite(e) && e > 0 ? String(Math.floor(e)) : "";
}
function Z(e) {
    return "string" == typeof e ? e.trim() : "";
}
function X(e) {
    let t = Number(e);
    return Number.isFinite(t) ? t : 0;
}
function Q(e) {
    if (!Number.isFinite(e) || e <= 0) return "";
    let t = Math.round(e), i = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), l = t % 60;
    return i > 0 ? `${i}:${String(r).padStart(2, "0")}:${String(l).padStart(2, "0")}` : `${r}:${String(l).padStart(2, "0")}`;
}
function Y(e) {
    if (!K(e)) return null;
    let t = G(e.id), i = Z(e.name);
    if (!i) return null;
    let r = N(Z(e.img1v1Url) || Z(e.picUrl) || Z(e.avatarUrl)), l = Array.isArray(e.alias) ? e.alias.map(Z).filter(Boolean) : [], a = Z(e.trans) || l[0] || void 0;
    return z({
        id: t,
        name: i
    }, r ? {
        imageUrl: r
    } : {}, a ? {
        subtitle: a
    } : {});
}
function ee(e) {
    if (!K(e)) return null;
    let t = G(e.id), i = Z(e.name);
    if (!t || !i) return null;
    let r = (Array.isArray(e.artists) ? e.artists : e.artist ? [
        e.artist
    ] : []).map(Y).filter((e)=>null !== e), l = N(Z(e.picUrl) || Z(e.blurPicUrl)), a = function(e) {
        let t = X(e);
        if (t <= 0) return;
        let i = new Date(t);
        if (Number.isNaN(i.getTime())) return;
        let r = i.getUTCFullYear(), l = String(i.getUTCMonth() + 1).padStart(2, "0"), a = String(i.getUTCDate()).padStart(2, "0");
        return `${r}-${l}-${a}`;
    }(e.publishTime), n = Z(e.description) || void 0, o = X(e.size) || void 0, s = Z(e.company) || void 0, u = Z(e.subType) || void 0;
    return z({
        id: t,
        name: i,
        artists: r
    }, l ? {
        imageUrl: l
    } : {}, a ? {
        released: a
    } : {}, n ? {
        description: n
    } : {}, o ? {
        trackCount: o
    } : {}, s ? {
        company: s
    } : {}, u ? {
        subType: u
    } : {});
}
function et(e) {
    if (!K(e)) return null;
    let t = G(e.id), i = Z(e.name);
    if (!t || !i) return null;
    let r = N(Z(e.coverImgUrl) || Z(e.picUrl)), l = K(e.creator) ? e.creator : void 0, a = Z(null == l ? void 0 : l.nickname) || Z(e.copywriter) || void 0, n = X(e.trackCount) || void 0, o = Array.isArray(e.tags) ? e.tags.map(Z).filter((e)=>!!e) : void 0, s = [], u = Z(e.updateFrequency);
    u && s.push(u);
    let d = Z(e.description);
    if (d && s.push(d), Array.isArray(e.tracks) && e.tracks.length) {
        let t = e.tracks.slice(0, 3).map((e, t)=>{
            if (!K(e)) return "";
            let i = Z(e.first), r = Z(e.second);
            return i ? r ? `${t + 1}. ${i} · ${r}` : `${t + 1}. ${i}` : "";
        }).filter(Boolean);
        t.length && s.push(t.join("\n"));
    }
    let c = s.filter(Boolean).join("\n") || void 0;
    return z({
        id: t,
        name: i
    }, r ? {
        imageUrl: r
    } : {}, a ? {
        owner: a
    } : {}, c ? {
        description: c
    } : {}, n ? {
        trackCount: n
    } : {}, (null == o ? void 0 : o.length) ? {
        tags: o
    } : {});
}
function ei(e) {
    if (!K(e)) return null;
    let t = K(e.song) ? e.song : e, i = G(t.id) || G(e.id), r = Z(t.name) || Z(e.name);
    if (!i || !r) return null;
    let l = (Array.isArray(t.ar) ? t.ar : Array.isArray(t.artists) ? t.artists : Array.isArray(e.ar) ? e.ar : []).map(Y).filter((e)=>null !== e), a = K(t.al) ? t.al : K(t.album) ? t.album : void 0, n = G(null == a ? void 0 : a.id), o = Z(null == a ? void 0 : a.name), s = N(Z(null == a ? void 0 : a.picUrl) || Z(e.picUrl)), u = X(t.dt) || X(t.duration), d = u > 0 ? Math.round(u / 1000) : 0, c = X(t.fee), p = X(t.mv) || X(t.mvid) || X(e.mv) || void 0;
    return z(J(z({
        id: i,
        name: r,
        artists: l
    }, o || n ? {
        album: {
            id: n,
            name: o,
            imageUrl: s
        }
    } : {}), {
        duration: d
    }), s ? {
        imageUrl: s
    } : {}, c ? {
        fee: c
    } : {}, p && p > 0 ? {
        mvId: p
    } : {});
}
function er(e) {
    if (!K(e)) return null;
    let t = G(e.id), i = Z(e.name);
    if (!t || !i) return null;
    let r = N(Z(e.picUrl) || Z(e.intervenePicUrl)), l = K(e.dj) ? e.dj : void 0, a = Z(null == l ? void 0 : l.nickname) || Z(e.rcmdtext) || Z(e.rcmdText) || void 0, n = Z(e.category) || void 0, o = Z(e.desc) || Z(e.rcmdText) || Z(e.rcmdtext) || void 0, s = X(e.programCount) || void 0;
    return z({
        id: t,
        name: i
    }, r ? {
        imageUrl: r
    } : {}, a ? {
        host: a
    } : {}, n ? {
        category: n
    } : {}, o ? {
        description: o
    } : {}, s ? {
        programCount: s
    } : {});
}
function el(e) {
    if (!K(e)) return null;
    let t = K(e.mainSong) ? e.mainSong : void 0, i = G(null == t ? void 0 : t.id) || G(e.mainTrackId), r = G(e.id) || i, l = Z(e.name) || Z(null == t ? void 0 : t.name);
    if (!i || !l) return null;
    let a = N(Z(e.coverUrl) || Z(e.blurCoverUrl)), n = K(e.dj) ? e.dj : void 0, o = K(e.radio) ? e.radio : void 0, s = Z(null == n ? void 0 : n.nickname) || void 0, u = Z(null == o ? void 0 : o.name) || void 0, d = X(e.duration) || X(null == t ? void 0 : t.duration), c = d > 0 ? Math.round(d / 1000) : 0, p = Z(e.description) || void 0;
    return z(J(z({
        id: r,
        mainSongId: i,
        name: l
    }, a ? {
        imageUrl: a
    } : {}, s ? {
        host: s
    } : {}, u ? {
        radioName: u
    } : {}), {
        duration: c
    }), p ? {
        description: p
    } : {});
}
function ea(e) {
    if (!K(e)) return null;
    let t = G(e.tagId), i = Z(e.tagName);
    if (!t || !i) return null;
    let r = Z(e.enName) || void 0, l = N(Z(e.picUrl));
    return z({
        tagId: t,
        tagName: i
    }, r ? {
        enName: r
    } : {}, l ? {
        imageUrl: l
    } : {});
}
function en(e) {
    if (!(null == e ? void 0 : e.length)) return;
    let t = new Set(), i = [];
    for (let r of e){
        let e = r.trim();
        !e || t.has(e) || (t.add(e), i.push({
            id: w(e),
            title: e
        }));
    }
    return i.length ? i : void 0;
}
function eo(e) {
    let t = new Set(), i = [];
    for (let r of e)!r.id || !r.name || t.has(r.id) || (t.add(r.id), i.push(J(z({
        id: r.id,
        title: r.name
    }, r.imageUrl ? {
        avatar: r.imageUrl
    } : {}), {
        role: Widget.i18n("歌手")
    })));
    return i.length ? i : void 0;
}
function es(e) {
    var t, i;
    let r = e.artists.map((e)=>e.name).filter(Boolean).join(" / ") || (null == (t = e.album) ? void 0 : t.name) || void 0, l = e.imageUrl || (null == (i = e.album) ? void 0 : i.imageUrl), a = eo(e.artists), n = Q(e.duration);
    return z({
        id: e.id,
        type: "url",
        mediaType: "song",
        link: S(e.id),
        title: e.name
    }, r ? {
        subtitle: r
    } : {}, l ? {
        posterPath: l,
        coverUrl: l
    } : {}, e.duration > 0 ? {
        duration: e.duration,
        durationText: n
    } : {}, a ? {
        peoples: a
    } : {});
}
function eu(e) {
    var t;
    let i = e.artists.map((e)=>e.name).filter(Boolean).join(" / "), r = eo(e.artists);
    return z({
        id: e.id,
        type: "url",
        mediaType: "album",
        link: (t = e.id, `${v}${t}`),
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
function ed(e) {
    let t = en(e.tags);
    return z({
        id: e.id,
        type: "url",
        mediaType: "playlist",
        link: I(e.id),
        title: e.name
    }, e.owner ? {
        subtitle: e.owner
    } : {}, e.imageUrl ? {
        posterPath: e.imageUrl,
        coverUrl: e.imageUrl
    } : {}, e.description ? {
        description: e.description
    } : {}, t ? {
        genreItems: t
    } : {});
}
function ec(e) {
    let t = [
        e.host || "",
        e.category || ""
    ].filter(Boolean).join(" · ") || void 0;
    return z({
        id: `dj:${e.id}`,
        type: "url",
        mediaType: "playlist",
        link: C(e.id),
        title: e.name
    }, t ? {
        subtitle: t
    } : {}, e.imageUrl ? {
        posterPath: e.imageUrl,
        coverUrl: e.imageUrl
    } : {}, e.description ? {
        description: e.description
    } : {});
}
function ep(e) {
    let t = [
        e.host || "",
        e.radioName || ""
    ].filter(Boolean).join(" · ") || void 0, i = Q(e.duration);
    return z({
        id: e.mainSongId,
        type: "url",
        mediaType: "song",
        link: S(e.mainSongId),
        title: e.name
    }, t ? {
        subtitle: t
    } : {}, e.imageUrl ? {
        posterPath: e.imageUrl,
        coverUrl: e.imageUrl
    } : {}, e.duration > 0 ? {
        duration: e.duration,
        durationText: i
    } : {}, e.description ? {
        description: e.description
    } : {});
}
function ef(e, t) {
    return z({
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
function em(e) {
    let t = new Set(), i = [];
    for (let r of e){
        let e = `${r.mediaType || r.type}:${r.id}`;
        t.has(e) || (t.add(e), i.push(r));
    }
    return i;
}
function ey(e) {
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
function eg(e, t) {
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
let ev = "ncm:config", eh = "ncm:deviceId", eb = "ncm:serverCookies", eA = "ncm:account", ek = "ncm:streams", eP = "ncm:songMeta", eS = "ncm:genreCovers", eI = "ncm:artistAvatars", eC = "ncm:loginCookie", eU = "ncm:activeCookie", ew = "ncm:loginRefreshedAt", eT = "ncm:loginExpired", eM = {
    cookie: "",
    quality: "exhigh",
    allowTrial: !1,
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
function ej(e, t) {
    try {
        Widget.storage.set(e, t);
    } catch (e) {}
}
function eN(e) {
    try {
        Widget.storage.remove(e);
    } catch (e) {}
}
function e$(e) {
    return e && o.includes(e) ? e : "exhigh";
}
function eE(e) {
    return "system" === e || "app" === e || "auto" === e ? e : "auto";
}
function eD() {
    let e = eO(eC);
    return "string" == typeof e ? e.trim() : "";
}
function eL(e) {
    let t = eD(), i = t || e.cookie, r = eO(eU);
    if (r && "object" == typeof r && r.cookie === i && !!t === r.qr) return eg(ey({}, e), {
        cookie: i,
        sessionId: r.sessionId
    });
    let l = `${Date.now()}-${Math.random()}`;
    return eN(eA), eN(ek), eN(eP), eN(eb), ej(eU, {
        sessionId: l,
        revision: 0,
        cookie: i,
        qr: !!t
    }), t && (r !== i && eW(), eN(eT)), eg(ey({}, e), {
        cookie: i,
        sessionId: l
    });
}
function eR(e) {
    let t = eO(eU), i = eD();
    if ((null == t ? void 0 : t.sessionId) !== e.sessionId || !!i !== t.qr || t.cookie !== (i || e_().cookie)) throw Error(Widget.i18n("登录状态已变化，请重试"));
    return t;
}
function eW(e = Date.now()) {
    ej(ew, e);
}
function e_() {
    let e = eO(ev);
    return e && "object" == typeof e ? {
        cookie: "string" == typeof e.cookie ? e.cookie : eM.cookie,
        quality: e$(e.quality),
        allowTrial: !!e.allowTrial,
        playerType: eE(e.playerType),
        reportHistory: !!e.reportHistory
    } : ey({}, eM);
}
function eV() {
    let e = eO(eb);
    return e && "object" == typeof e ? ey({}, e) : {};
}
function ex(e, t, i) {
    eR(e);
    let r = t.filter((e)=>"song" === e.mediaType && "string" == typeof e.id && e.id);
    if (!r.length) return;
    let l = new Map();
    if (i) for (let e of i)e.id && l.set(e.id, e);
    let a = eO(eP), n = a && "object" == typeof a ? ey({}, a) : {};
    for (let e of r){
        var o, s;
        let t = String(e.id), i = n[t], r = l.get(t), a = null != (o = null == r ? void 0 : r.mvId) ? o : null == i ? void 0 : i.mvId, u = (null == r ? void 0 : r.albumId) || (null == i ? void 0 : i.albumId);
        delete n[t], n[t] = ey({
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
        } : {}, (null == (s = e.peoples) ? void 0 : s.length) ? {
            peoples: e.peoples
        } : {}, a && a > 0 ? {
            mvId: a
        } : {}, u ? {
            albumId: u
        } : {});
    }
    let u = Object.keys(n);
    if (u.length > 160) for (let e of u.slice(0, u.length - 160))delete n[e];
    ej(eP, n);
}
function eH(e, t, i = Date.now()) {
    eR(e);
    let r = Object.entries(t).filter(([e, t])=>!!(e && t));
    if (!r.length) return;
    let l = eO(eI), a = l && "object" == typeof l ? ey({}, l) : {};
    for (let [e, t] of r)delete a[e], a[e] = {
        url: t,
        cachedAt: i
    };
    let n = Object.keys(a);
    if (n.length > 300) for (let e of n.slice(0, n.length - 300))delete a[e];
    ej(eI, a);
}
function eF(e, t, i, r, l, a, n) {
    try {
        var o = e[a](n), s = o.value;
    } catch (e) {
        i(e);
        return;
    }
    o.done ? t(s) : Promise.resolve(s).then(r, l);
}
function eq(e) {
    return function() {
        var t = this, i = arguments;
        return new Promise(function(r, l) {
            var a = e.apply(t, i);
            function n(e) {
                eF(a, r, l, n, o, "next", e);
            }
            function o(e) {
                eF(a, r, l, n, o, "throw", e);
            }
            n(void 0);
        });
    };
}
function eB(e, t, i) {
    return t in e ? Object.defineProperty(e, t, {
        value: i,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = i, e;
}
function ez(e) {
    for(var t = 1; t < arguments.length; t++){
        var i = null != arguments[t] ? arguments[t] : {}, r = Object.keys(i);
        "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(i).filter(function(e) {
            return Object.getOwnPropertyDescriptor(i, e).enumerable;
        }))), r.forEach(function(t) {
            eB(e, t, i[t]);
        });
    }
    return e;
}
function eJ(e, t) {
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
class eK extends Error {
    constructor(e, t = 0, i = !1){
        super(e), eB(this, "code", void 0), eB(this, "transient", void 0), this.name = "NeteaseApiError", this.code = t, this.transient = i;
    }
}
let eG = new Set([
    "mp3",
    "flac",
    "m4a",
    "aac",
    "ogg",
    "wav",
    "mp4"
]);
function eZ(e) {
    let t = eV(), i = R(e), r = {};
    return t.NMTID && (r.NMTID = t.NMTID), t.__csrf && (r.__csrf = t.__csrf), Object.assign(r, i.cookies), !i.cookies.NMTID && t.NMTID && (r.NMTID = t.NMTID), r;
}
function eX(e) {
    return Object.entries(e).map(([e, t])=>`${encodeURIComponent(e)}=${encodeURIComponent(String(t))}`).join("&");
}
function eQ(e) {
    if (e instanceof eK) return e.transient;
    let t = e instanceof Error ? e.message : String(e);
    return /^HTTP\s+(?:429|5\d\d)\b/i.test(t);
}
function eY(e, t = 3) {
    return eq(function*() {
        let i;
        for(let r = 1; r <= t; r++)try {
            return yield e(r);
        } catch (e) {
            if (i = e, !eQ(e) || r >= t) throw e;
            yield function(e) {
                return eq(function*() {
                    yield new Promise((t)=>setTimeout(t, e));
                })();
            }(250 * r);
        }
        throw i;
    })();
}
function e0(e, t, i) {
    return eq(function*() {
        try {
            var r;
            let l = yield Widget.http.request(t), a = function(e) {
                if ("string" == typeof e) try {
                    return JSON.parse(e);
                } catch (e) {
                    throw new eK(Widget.i18n("网易云返回了无法解析的响应"), 0, !1);
                }
                if (e && "object" == typeof e) return e;
                throw new eK(Widget.i18n("网易云返回了无效数据"), 0, !1);
            }(l.data), n = function(e, t) {
                let i = e.code;
                if (null == i) return;
                let r = Number(i);
                if (t.includes(r)) return;
                if (301 === r || 302 === r || 401 === r) return new eK(Widget.i18n("网易云登录状态已失效或需要登录，请检查 Cookie 配置"), r, !1);
                if (-460 === r || 460 === r) return new eK(Widget.i18n("网易云暂时触发风控限制，请稍后重试"), r, !0);
                if (405 === r || 429 === r) return new eK(Widget.i18n("网易云请求过于频繁，请稍后重试"), r, !0);
                let l = "string" == typeof e.message && e.message.trim() ? e.message.trim() : `code ${r}`;
                return new eK(`${Widget.i18n("网易云接口返回错误")} (${l})`, r, r >= 500);
            }(a, null != (r = i.allowedCodes) ? r : [
                200
            ]), o = function(e, t = Date.now()) {
                let i = {}, r = [];
                if (!e) return {
                    updates: i,
                    deletes: r
                };
                let l = "";
                for (let [t, i] of Object.entries(e))"set-cookie" === t.toLowerCase() && "string" == typeof i && (l = l ? `${l}, ${i}` : i);
                if (!l) return {
                    updates: i,
                    deletes: r
                };
                for (let e of function(e) {
                    if (!e) return [];
                    let t = [], i = 0, r = !1;
                    for(let l = 0; l < e.length; l++){
                        let a = e[l];
                        if (";" === a) {
                            let t = e.slice(l + 1).trimStart();
                            r = /^expires\s*=/i.test(t);
                        } else if ("," === a) {
                            if (r) {
                                r = !1;
                                continue;
                            }
                            let a = e.slice(i, l).trim();
                            a && t.push(a), i = l + 1;
                        }
                    }
                    let l = e.slice(i).trim();
                    return l && t.push(l), t;
                }(l)){
                    var a;
                    let l = e.split(";"), n = (null == (a = l[0]) ? void 0 : a.trim()) || "", o = n.indexOf("=");
                    if (o <= 0) continue;
                    let s = n.slice(0, o).trim();
                    if (!$.includes(s)) continue;
                    let u = n.slice(o + 1).trim(), d = !u;
                    for (let e of l.slice(1)){
                        let i = e.trim(), r = /^max-age\s*=\s*(-?\d+)$/i.exec(i);
                        (null == r ? void 0 : r[1]) && 0 >= Number(r[1]) && (d = !0);
                        let l = /^expires\s*=\s*(.+)$/i.exec(i);
                        if (null == l ? void 0 : l[1]) {
                            let e = Date.parse(l[1]);
                            Number.isFinite(e) && e <= t && (d = !0);
                        }
                    }
                    if (d) delete i[s], r.includes(s) || r.push(s);
                    else {
                        i[s] = u;
                        let e = r.indexOf(s);
                        e >= 0 && r.splice(e, 1);
                    }
                }
                return {
                    updates: i,
                    deletes: r
                };
            }(l.headers);
            if (n && delete o.updates.MUSIC_U, !function(e, t, i) {
                let r = eR(e);
                if (r.revision !== e.revision || (!function(e) {
                    if (!(Object.keys(e.updates).length > 0) && !e.deletes.length) return;
                    let t = eV();
                    for (let i of e.deletes)delete t[i];
                    for (let [i, r] of Object.entries(e.updates))r && (t[i] = r);
                    ej(eb, t);
                }(t), !r.qr)) return;
                let l = r.cookie, a = t.updates.MUSIC_U;
                if (a) {
                    let { cookies: e } = R(l);
                    e.MUSIC_U !== a && (l = L(eg(ey({}, e), {
                        MUSIC_U: a
                    })), ej(eC, l));
                }
                (void 0 !== i || l !== r.cookie) && (ej(eU, eg(ey({}, r), {
                    cookie: l,
                    revision: r.revision + 1
                })), eW(i));
            }(e, o, n ? void 0 : i.refreshedAt), n) throw n;
            return a;
        } catch (t) {
            throw eR(e), t;
        }
    })();
}
function e1(t, r) {
    return eq(function*(t, r = {}, l, a = {}) {
        var n;
        let o, s = a.method || "GET", u = eR(l), d = eZ(u.cookie), c = ez({}, r);
        "POST" === s && d.__csrf && void 0 === c.csrf_token && (c.csrf_token = d.__csrf);
        let p = L(d), f = ez({
            "user-agent": i,
            referer: `${e}/`
        }, p ? {
            cookie: p
        } : {}), m = `${e}${t}`;
        if ("POST" === s) f["content-type"] = "application/x-www-form-urlencoded", o = eX(c);
        else {
            let e = eX(c);
            e && (m += (m.includes("?") ? "&" : "?") + e);
        }
        return e0(u, eJ(ez({
            url: m,
            method: s,
            headers: f
        }, void 0 !== o ? {
            data: o
        } : {}), {
            timeout: null != (n = a.timeout) ? n : 18
        }), a);
    }).apply(this, arguments);
}
function e2(e, i, o) {
    return eq(function*(e, i, o, s = {}) {
        var u;
        let d = eR(o), c = eZ(d.cookie), p = Date.now(), f = function() {
            let e = eO(eh);
            if ("string" == typeof e && /^[0-9A-F]{52}$/.test(e)) return e;
            let t = "";
            for(let e = 0; e < 52; e++)t += Math.floor(16 * Math.random()).toString(16).toUpperCase();
            return ej(eh, t), t;
        }(), m = "android" === s.clientProfile ? a : "osx" === s.clientProfile ? l : r, y = "android" === s.clientProfile ? "NeteaseMusic/9.5.61.260802021928(9005061);Dalvik/2.1.0 (Linux; U; Android 12; HBN-AL00 Build/cd737a2.0)" : "osx" === s.clientProfile ? "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36" : n, g = eJ(ez({}, m), {
            deviceId: f,
            mobilename: "",
            buildver: String(Math.floor(p / 1000)),
            requestId: `${p}_${String(Math.floor(1000 * Math.random())).padStart(4, "0")}`,
            __csrf: c.__csrf || ""
        });
        c.MUSIC_U && (g.MUSIC_U = c.MUSIC_U), c.NMTID && (g.NMTID = c.NMTID);
        let v = function(e, i, r = t) {
            let l = JSON.stringify(i), a = function(e) {
                let t = W(e), i = 8 * t.length, r = ((t.length + 8 >>> 6) + 1) * 64, l = new Uint8Array(r);
                l.set(t), l[t.length] = 0x80;
                let a = i >>> 0, n = Math.floor(i / 0x100000000) >>> 0, o = r - 8;
                l[o] = 0xff & a, l[o + 1] = a >>> 8 & 0xff, l[o + 2] = a >>> 16 & 0xff, l[o + 3] = a >>> 24 & 0xff, l[o + 4] = 0xff & n, l[o + 5] = n >>> 8 & 0xff, l[o + 6] = n >>> 16 & 0xff, l[o + 7] = n >>> 24 & 0xff;
                let s = 0x67452301, u = 0xefcdab89, d = 0x98badcfe, c = 0x10325476, p = new Uint32Array(16);
                for(let e = 0; e < r; e += 64){
                    for(let t = 0; t < 16; t++){
                        let i = e + 4 * t;
                        p[t] = (l[i] | l[i + 1] << 8 | l[i + 2] << 16 | l[i + 3] << 24) >>> 0;
                    }
                    let t = s, i = u, r = d, a = c;
                    for(let e = 0; e < 64; e++){
                        var f, m;
                        let l, n;
                        e < 16 ? (l = i & r | ~i & a, n = e) : e < 32 ? (l = a & i | ~a & r, n = 5 * e + 1 & 15) : e < 48 ? (l = i ^ r ^ a, n = 3 * e + 5 & 15) : (l = r ^ (i | ~a), n = 7 * e & 15);
                        let o = a;
                        a = r, r = i, i = i + ((f = t + l + x[e] + p[n] | 0) << (m = V[e]) | f >>> 32 - m) | 0, t = o;
                    }
                    s = s + t | 0, u = u + i | 0, d = d + r | 0, c = c + a | 0;
                }
                return H(s) + H(u) + H(d) + H(c);
            }(`nobody${e}use${l}md5forencrypt`);
            return function(e, i = t) {
                let r = W(e), l = function(e) {
                    if (16 !== e.length) throw Error(`AES-128 key must be 16 bytes, got ${e.length}`);
                    let t = new Uint8Array(176);
                    t.set(e);
                    for(let e = 4; e < 44; e++){
                        let i = (e - 1) * 4, r = t[i], l = t[i + 1], a = t[i + 2], n = t[i + 3];
                        if (e % 4 == 0) {
                            let t = r;
                            r = F[l] ^ q[e / 4 - 1], l = F[a], a = F[n], n = F[t];
                        }
                        let o = (e - 4) * 4, s = 4 * e;
                        t[s] = t[o] ^ r, t[s + 1] = t[o + 1] ^ l, t[s + 2] = t[o + 2] ^ a, t[s + 3] = t[o + 3] ^ n;
                    }
                    return t;
                }(W(i)), a = 16 - r.length % 16, n = new Uint8Array(r.length + a);
                n.set(r), n.fill(a, r.length);
                let o = new Uint8Array(16), s = "";
                for(let e = 0; e < n.length; e += 16){
                    o.set(n.subarray(e, e + 16)), function(e, t) {
                        for(let i = 0; i < 16; i++)e[i] ^= t[i];
                        for(let i = 1; i <= 10; i++){
                            for(let t = 0; t < 16; t++)e[t] = F[e[t]];
                            let r = e[1];
                            if (e[1] = e[5], e[5] = e[9], e[9] = e[13], e[13] = r, r = e[2], e[2] = e[10], e[10] = r, r = e[6], e[6] = e[14], e[14] = r, r = e[15], e[15] = e[11], e[11] = e[7], e[7] = e[3], e[3] = r, i < 10) for(let t = 0; t < 16; t += 4){
                                let i = e[t], r = e[t + 1], l = e[t + 2], a = e[t + 3], n = i ^ r ^ l ^ a;
                                e[t] = i ^ n ^ B(i ^ r), e[t + 1] = r ^ n ^ B(r ^ l), e[t + 2] = l ^ n ^ B(l ^ a), e[t + 3] = a ^ n ^ B(a ^ i);
                            }
                            let l = 16 * i;
                            for(let i = 0; i < 16; i++)e[i] ^= t[l + i];
                        }
                    }(o, l);
                    for(let e = 0; e < 16; e++)s += o[e].toString(16).padStart(2, "0").toUpperCase();
                }
                return s;
            }(`${e}-36cd479b6b5-${l}-36cd479b6b5-${a}`, r);
        }(e, eJ(ez({}, i), {
            header: g,
            e_r: !1
        })), h = Object.entries(g).map(([e, t])=>`${encodeURIComponent(e)}=${encodeURIComponent(t)}`).join("; "), b = s.host || "https://interfacepc.music.163.com";
        return e0(d, {
            url: `${b}${e.replace(/^\/api\//, "/eapi/")}`,
            method: "POST",
            headers: {
                "content-type": "application/x-www-form-urlencoded",
                "user-agent": y,
                cookie: h
            },
            data: `params=${v}`,
            timeout: null != (u = s.timeout) ? u : 18
        }, s);
    }).apply(this, arguments);
}
function e3(e, t) {
    return eq(function*() {
        let i = yield function(e) {
            return eq(function*(e, t = Date.now()) {
                let i, r = eR(e);
                if (!r.qr) return e;
                let l = Number.isFinite(i = Number(eO(ew))) && i > 0 ? i : null;
                if (null === l && eW(t), null === l || t - l < 86400000) return eJ(ez({}, e), {
                    cookie: r.cookie
                });
                try {
                    yield e2("/api/login/token/refresh", {}, e, {
                        timeout: 10,
                        refreshedAt: t
                    });
                } catch (t) {
                    if (t instanceof eK && [
                        301,
                        302,
                        401
                    ].includes(t.code)) {
                        let t;
                        return (t = eR(e)).qr && t.revision === r.revision ? (eN(eC), ej(eT, !0), eL(e_())) : eg(ey({}, e), {
                            cookie: t.cookie
                        });
                    }
                }
                return eJ(ez({}, e), {
                    cookie: eR(e).cookie
                });
            }).apply(this, arguments);
        }(function(e) {
            let t = e_();
            if (!e) return eL(t);
            let i = {
                cookie: "string" == typeof e.cookie ? e.cookie.trim() : t.cookie,
                quality: void 0 !== e.quality ? e$(e.quality) : t.quality,
                allowTrial: void 0 !== e.allowTrial ? "true" === e.allowTrial : t.allowTrial,
                playerType: void 0 !== e.playerType ? eE(e.playerType) : t.playerType,
                reportHistory: void 0 !== e.reportHistory ? "true" === e.reportHistory : t.reportHistory
            };
            return ej(ev, i), eL(i);
        }(e));
        eR(i);
        try {
            return yield t(i);
        } finally{
            eR(i);
        }
    })();
}
function e6(e) {
    return (t)=>e3(t, (i)=>e(t, i));
}
function e8(e) {
    return eq(function*() {
        var t, i, r;
        let l = R(e.cookie);
        if (!l.hasMusicU && !0 === eO(eT)) throw Error(Widget.i18n("网易云登录已过期，请在模块设置的「模块操作」里点「登录网易云音乐」重新登录"));
        if (!l.hasMusicU) throw Error(Widget.i18n("请在模块设置中填写包含 MUSIC_U 的网易云音乐 Cookie 后查看个人内容"));
        let a = function(e, t = Date.now()) {
            eR(e);
            let i = eO(eA);
            return i && i.sessionId === e.sessionId && i.uid && !(t - i.cachedAt > 1800000) ? i : null;
        }(e);
        if (a) return {
            uid: a.uid,
            nickname: a.nickname
        };
        let n = yield e1("/api/nuser/account/get", {}, e), o = null != (t = null == (i = n.profile) ? void 0 : i.userId) ? t : null == (r = n.account) ? void 0 : r.id, s = o ? String(o) : "";
        if (!s || !/^\d+$/.test(s) || !n.profile) throw Error(Widget.i18n("网易云登录状态已失效或 Cookie 无效，请更新包含 MUSIC_U 的 Cookie"));
        let u = "string" == typeof n.profile.nickname ? n.profile.nickname : "";
        return !function(e, t, i, r = Date.now()) {
            eR(e), t && ej(eA, {
                uid: t,
                nickname: i,
                sessionId: e.sessionId,
                cachedAt: r
            });
        }(e, s, u), {
            uid: s,
            nickname: u
        };
    })();
}
function e5(e, t) {
    return eq(function*() {
        let i = Array.from(new Set(e.filter((e)=>/^\d+$/.test(e))));
        if (!i.length) return [];
        let r = new Map();
        for(let e = 0; e < i.length; e += 100){
            let l = i.slice(e, e + 100), a = yield e1("/api/v3/song/detail", {
                c: JSON.stringify(l.map((e)=>({
                        id: Number(e)
                    })))
            }, t, {
                method: "POST"
            });
            for (let e of Array.isArray(a.songs) ? a.songs : []){
                let t = ei(e);
                t && r.set(t.id, t);
            }
        }
        let l = [];
        for (let e of i){
            let t = r.get(e);
            t && l.push(t);
        }
        return l;
    })();
}
function e4(e, t, i, r) {
    return eq(function*() {
        if (!r.reportHistory || !R(r.cookie).hasMusicU) return;
        let l = /^\d+$/.test(String(t || "")) ? String(t) : "0", a = {
            id: e,
            type: "song",
            mainsite: "1",
            mainsiteWeb: "1",
            content: `id=${l}`
        }, n = {
            host: "https://clientlog.music.163.com",
            clientProfile: "osx",
            timeout: 4
        };
        yield e2("/api/feedback/weblog", {
            logs: JSON.stringify([
                {
                    action: "startplay",
                    json: a
                }
            ])
        }, r, n), yield e2("/api/feedback/weblog", {
            logs: JSON.stringify([
                {
                    action: "play",
                    json: eJ(ez({}, a), {
                        download: 0,
                        end: "playend",
                        sourceId: l,
                        time: Math.max(0, Math.round(i)),
                        wifi: 0,
                        source: "list"
                    })
                }
            ])
        }, r, n);
    })();
}
let e9 = /\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g, e7 = /^\[(ti|ar|al|by|offset):[^\]]*\]$/i;
function te(e) {
    if ("string" != typeof e) return "";
    let t = e.replace(/\r\n?/g, "\n").trim();
    if (!t) return "";
    let i = t.split("\n").map((e)=>e.trim()).filter(Boolean);
    return 1 === i.length && /纯音乐[，,]?\s*请欣赏/.test(i[0]) ? "" : t;
}
function tt(e) {
    let t = [], i = [];
    for (let l of e.replace(/\r\n?/g, "\n").split("\n")){
        let e = l.trim();
        if (!e) continue;
        if (e7.test(e)) {
            t.push(e);
            continue;
        }
        let a = Array.from(e.matchAll(e9));
        if (!a.length) continue;
        let n = e.replace(e9, "").trim();
        if (n) for (let e of a){
            var r;
            let t = Number(e[1]), l = Number(e[2]), a = (r = e[3]) ? 1 === r.length ? 100 * Number(r) : 2 === r.length ? 10 * Number(r) : Number(r.slice(0, 3)) : 0;
            if (!Number.isFinite(t) || !Number.isFinite(l) || !Number.isFinite(a)) continue;
            let o = 60000 * t + 1000 * l + a;
            i.push({
                timeMs: o,
                timestamp: function(e) {
                    let t = Math.max(0, Math.round(e)), i = Math.floor(t / 60000), r = Math.floor(t % 60000 / 1000), l = Math.floor(t % 1000 / 10);
                    return `[${String(i).padStart(2, "0")}:${String(r).padStart(2, "0")}.${String(l).padStart(2, "0")}]`;
                }(o),
                text: n
            });
        }
    }
    return i.sort((e, t)=>e.timeMs - t.timeMs), {
        metadata: t,
        lines: i
    };
}
function ti(e) {
    return `data:text/plain;charset=utf-8;base64,${function(e) {
        let t = "";
        for(let i = 0; i < e.length; i += 3){
            let r = e[i], l = i + 1 < e.length, a = i + 2 < e.length, n = r << 16 | (l ? e[i + 1] : 0) << 8 | (a ? e[i + 2] : 0);
            t += _[n >>> 18 & 0x3f], t += _[n >>> 12 & 0x3f], t += l ? _[n >>> 6 & 0x3f] : "=", t += a ? _[0x3f & n] : "=";
        }
        return t;
    }(W(e))}`;
}
function tr(e, t, i, r, l, a, n) {
    try {
        var o = e[a](n), s = o.value;
    } catch (e) {
        i(e);
        return;
    }
    o.done ? t(s) : Promise.resolve(s).then(r, l);
}
function tl(e) {
    return function() {
        var t = this, i = arguments;
        return new Promise(function(r, l) {
            var a = e.apply(t, i);
            function n(e) {
                tr(a, r, l, n, o, "next", e);
            }
            function o(e) {
                tr(a, r, l, n, o, "throw", e);
            }
            n(void 0);
        });
    };
}
function ta(e) {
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
function tn(e, t) {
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
let to = e6(function(e, t) {
    return tl(function*() {
        var i, r, l, a, n, o, s;
        let u = e.filter || "all", d = R(t.cookie).hasMusicU;
        if ("daily" === u) {
            let i = yield e1("/api/v3/discovery/recommend/songs", {}, t), r = (Array.isArray(null == (n = i.data) ? void 0 : n.dailySongs) ? i.data.dailySongs : []).map(ei).filter((e)=>null !== e), l = em(r.map(es));
            return tP(t, r, l), tA(l, e);
        }
        if ("history_daily" === u) {
            if (!d) throw Error(Widget.i18n("请在模块设置中填写包含 MUSIC_U 的网易云音乐 Cookie 后查看个人内容"));
            let i = yield e2("/api/discovery/recommend/songs/history/recent", {}, t), r = (Array.isArray(null == (o = i.data) ? void 0 : o.dates) ? i.data.dates.filter(Boolean) : [])[0];
            if (!r) return [];
            let l = yield e2("/api/discovery/recommend/songs/history/detail", {
                date: r
            }, t), a = (Array.isArray(null == (s = l.data) ? void 0 : s.songs) ? l.data.songs : []).map(ei).filter((e)=>null !== e), n = em(a.map(es));
            return tP(t, a, n), tA(n, e);
        }
        if ("highquality" === u) {
            let i = yield e2("/api/playlist/highquality/list", {
                cat: "全部",
                limit: 60,
                lasttime: 0,
                total: !0
            }, t);
            return tA(em((Array.isArray(i.playlists) ? i.playlists : []).map(et).filter((e)=>null !== e).map(ed)), e);
        }
        let c = {};
        ("all" === u || "songs" === u) && (d && (c.dailySongs = e1("/api/v3/discovery/recommend/songs", {}, t).then((e)=>{
            var t;
            return (Array.isArray(null == (t = e.data) ? void 0 : t.dailySongs) ? e.data.dailySongs : []).map(ei).filter((e)=>null !== e);
        })), c.newSongs = e1("/api/personalized/newsong", {
            limit: 20
        }, t).then((e)=>(Array.isArray(e.result) ? e.result : []).map(ei).filter((e)=>null !== e))), ("all" === u || "playlists" === u) && (d && (c.dailyPlaylists = e1("/api/v1/discovery/recommend/resource", {}, t).then((e)=>(Array.isArray(e.recommend) ? e.recommend : []).map(et).filter((e)=>null !== e))), c.recommendedPlaylists = e1("/api/personalized/playlist", {
            limit: 30
        }, t).then((e)=>(Array.isArray(e.result) ? e.result : []).map(et).filter((e)=>null !== e)));
        let [p, f, m, y] = yield Promise.allSettled([
            null != (i = c.dailySongs) ? i : Promise.resolve([]),
            null != (r = c.dailyPlaylists) ? r : Promise.resolve([]),
            null != (l = c.recommendedPlaylists) ? l : Promise.resolve([]),
            null != (a = c.newSongs) ? a : Promise.resolve([])
        ]), g = [], v = [];
        if ("fulfilled" === p.status) for (let e of p.value)v.push(e), g.push(es(e));
        if ("fulfilled" === f.status) for (let e of f.value)g.push(ed(e));
        if ("fulfilled" === m.status) for (let e of m.value)g.push(ed(e));
        if ("fulfilled" === y.status) for (let e of y.value)v.push(e), g.push(es(e));
        if (!g.length) {
            let e = [
                p,
                f,
                m,
                y
            ].find((e)=>"rejected" === e.status);
            if ((null == e ? void 0 : e.status) === "rejected") throw e.reason;
        }
        let h = em(g);
        return tP(t, v, h), tA(h, e);
    })();
}), ts = e6(function(e, t) {
    return tl(function*() {
        var i, r;
        let l = "pc" === (i = e.clientType) || "iphone" === i || "android" === i || "ipad" === i ? i : "ipad", a = yield e2("/api/v2/banner/get", {
            clientType: l
        }, t), n = (Array.isArray(a.banners) ? a.banners : []).map((e)=>{
            let t = (null == e ? void 0 : e.targetId) !== void 0 ? String(e.targetId).trim() : "", i = Number(null == e ? void 0 : e.targetType) || 0, r = j("string" == typeof (null == e ? void 0 : e.pic) ? e.pic : "string" == typeof (null == e ? void 0 : e.imageUrl) ? e.imageUrl : void 0), l = "string" == typeof (null == e ? void 0 : e.typeTitle) ? e.typeTitle.trim() : "", a = 1 === i ? ei(null == e ? void 0 : e.song) : null;
            return {
                targetId: t,
                targetType: i,
                bannerImage: r,
                typeTitle: l,
                embeddedSong: a
            };
        }).filter((e)=>M(e.targetId) && "0" !== e.targetId && (1 === e.targetType || 10 === e.targetType || 1000 === e.targetType || 1009 === e.targetType));
        if (!n.length) return [];
        let o = n.filter((e)=>1 === e.targetType && !e.embeddedSong).map((e)=>e.targetId), s = Array.from(new Set(n.filter((e)=>10 === e.targetType).map((e)=>e.targetId))), u = Array.from(new Set(n.filter((e)=>1000 === e.targetType).map((e)=>e.targetId))), d = Array.from(new Set(n.filter((e)=>1009 === e.targetType).map((e)=>e.targetId))), [c, p, f, m] = yield Promise.all([
            o.length ? e5(o, t).catch(()=>[]) : Promise.resolve([]),
            Promise.allSettled(s.map((e)=>e1(`/api/v1/album/${e}`, {}, t, {
                    timeout: 8
                }))),
            Promise.allSettled(u.map((e)=>e1("/api/v6/playlist/detail", {
                    id: e,
                    n: 0,
                    s: 0
                }, t, {
                    method: "POST",
                    timeout: 8
                }))),
            Promise.allSettled(d.map((e)=>e2("/api/djradio/v2/get", {
                    id: e
                }, t, {
                    timeout: 8
                })))
        ]), y = new Map();
        for (let e of c)y.set(e.id, e);
        let g = new Map();
        for(let e = 0; e < s.length; e++){
            let t = p[e];
            if ("fulfilled" === t.status) {
                let i = ee(t.value.album);
                i && g.set(s[e], i);
            }
        }
        let v = new Map();
        for(let e = 0; e < u.length; e++){
            let t = f[e];
            if ("fulfilled" === t.status) {
                let i = et(t.value.playlist);
                i && v.set(u[e], i);
            }
        }
        let h = new Map();
        for(let e = 0; e < d.length; e++){
            let t = m[e];
            if ("fulfilled" === t.status) {
                let i = er(t.value.data);
                i && h.set(d[e], i);
            }
        }
        let b = [], A = [];
        for (let e of n){
            if (1 === e.targetType) {
                let t = null != (r = e.embeddedSong) ? r : y.get(e.targetId);
                t ? (A.push(t), b.push(tC(es(t), e.bannerImage, e.typeTitle))) : b.push(tC({
                    id: e.targetId,
                    type: "url",
                    mediaType: "song",
                    link: S(e.targetId),
                    title: e.typeTitle || e.targetId
                }, e.bannerImage, ""));
                continue;
            }
            if (10 === e.targetType) {
                let t = g.get(e.targetId), i = t ? eu(t) : {
                    id: e.targetId,
                    type: "url",
                    mediaType: "album",
                    link: `ncm:album:${e.targetId}`,
                    title: e.typeTitle || e.targetId
                };
                b.push(tC(i, e.bannerImage, t ? e.typeTitle : ""));
                continue;
            }
            if (1000 === e.targetType) {
                let t = v.get(e.targetId), i = t ? ed(t) : {
                    id: e.targetId,
                    type: "url",
                    mediaType: "playlist",
                    link: I(e.targetId),
                    title: e.typeTitle || e.targetId
                };
                b.push(tC(i, e.bannerImage, t ? e.typeTitle : ""));
                continue;
            }
            if (1009 === e.targetType) {
                let t = h.get(e.targetId), i = t ? ec(t) : {
                    id: `dj:${e.targetId}`,
                    type: "url",
                    mediaType: "playlist",
                    link: C(e.targetId),
                    title: e.typeTitle || e.targetId
                };
                b.push(tC(i, e.bannerImage, t ? e.typeTitle : ""));
            }
        }
        let k = em(b);
        return tP(t, A, k), tA(k, e);
    })();
}), tu = e6(function(e, t) {
    return tl(function*() {
        let i = e.category || "all";
        if ("artists" === i) {
            var r;
            let i = f["EA" === e.artistArea || "KR" === e.artistArea || "JP" === e.artistArea ? e.artistArea : "ZH"], l = yield e2("/api/toplist/artist", {
                type: i,
                limit: 100,
                offset: 0,
                total: !0
            }, t);
            return tA(em((Array.isArray(null == (r = l.list) ? void 0 : r.artists) ? l.list.artists : []).map(Y).filter((e)=>null !== e && !!e.id).map((e)=>ef(e))), e);
        }
        let l = yield e1("/api/toplist/detail", {}, t);
        return tA(em((Array.isArray(l.list) ? l.list : []).filter((e)=>{
            let t = "string" == typeof e.ToplistType && e.ToplistType.length > 0;
            return "official" === i ? t : "global" !== i || !t;
        }).map(et).filter((e)=>null !== e).map(ed)), e);
    })();
}), td = e6(function(e, t) {
    return tl(function*() {
        var i;
        let r = e.category || "albums", l = "ZH" === (i = e.area) || "EA" === i || "KR" === i || "JP" === i ? i : "ALL", a = tb(e);
        if ("songs" === r) {
            let e = d[l], i = yield e1("/api/v1/discovery/new/songs", {
                areaId: e,
                total: !0
            }, t, {
                method: "POST"
            }), r = (Array.isArray(i.data) ? i.data : []).map(ei).filter((e)=>null !== e), n = em(r.map(es));
            return tP(t, r, n), n.slice(a, a + 30);
        }
        let n = yield e1("/api/album/new", {
            area: l,
            limit: 30,
            offset: a
        }, t);
        return em((Array.isArray(n.albums) ? n.albums : []).map(ee).filter((e)=>null !== e).map(eu));
    })();
}), tc = e6(function(e, t) {
    return tl(function*() {
        var i, r, l, a;
        let n = tk((e.genreId || "").trim(), k);
        if (!n) {
            let i = e.source || "all";
            if ("styles" === i) {
                let i = yield e2("/api/tag/list/get", {}, t);
                return tA((Array.isArray(i.data) ? i.data : []).map(ea).filter((e)=>null !== e).map((e)=>ta({
                        id: `style:${e.tagId}`,
                        type: "url",
                        mediaType: "genre",
                        link: w(`style:${e.tagId}`),
                        title: e.tagName,
                        subtitle: e.enName || Widget.i18n("曲风馆"),
                        genreTitle: e.tagName
                    }, e.imageUrl ? {
                        posterPath: e.imageUrl,
                        coverUrl: e.imageUrl
                    } : {})), e);
            }
            let r = yield tl(function*() {
                let e = function(e = Date.now()) {
                    let t = eO(eS);
                    if (!t || "object" != typeof t) return {};
                    let i = {};
                    for (let [r, l] of Object.entries(t))l && "string" == typeof l.url && "number" == typeof l.cachedAt && e - l.cachedAt <= 86400000 && (i[r] = l.url);
                    return i;
                }(), i = y.filter((t)=>!e[t.id]);
                if (!i.length) return e;
                let r = ta({}, e), l = {}, a = i.filter((e)=>!!e.styleTagId);
                if (a.length) try {
                    let e = yield e2("/api/tag/list/get", {}, t, {
                        timeout: 6
                    }), i = new Map();
                    for (let t of Array.isArray(e.data) ? e.data : []){
                        let e = ea(t);
                        (null == e ? void 0 : e.tagId) && e.imageUrl && i.set(e.tagId, e.imageUrl);
                    }
                    for (let e of a){
                        let t = e.styleTagId ? i.get(e.styleTagId) : void 0;
                        t && (r[e.id] = t, l[e.id] = t);
                    }
                } catch (e) {}
                let n = y.filter((e)=>!r[e.id]);
                if (n.length) {
                    let e = yield Promise.allSettled(n.map((e)=>e2("/api/playlist/list", {
                            cat: e.id,
                            order: "hot",
                            limit: 1,
                            offset: 0
                        }, t, {
                            timeout: 6
                        })));
                    for(let t = 0; t < n.length; t++){
                        let i = e[t];
                        if ("fulfilled" !== i.status) continue;
                        let a = Array.isArray(i.value.playlists) ? i.value.playlists[0] : void 0, o = N((null == a ? void 0 : a.coverImgUrl) || (null == a ? void 0 : a.picUrl));
                        if (o) {
                            let e = n[t].id;
                            r[e] = o, l[e] = o;
                        }
                    }
                }
                return Object.keys(l).length && function(e, t, i = Date.now()) {
                    eR(e);
                    let r = Object.entries(t).filter(([, e])=>!!e);
                    if (!r.length) return;
                    let l = eO(eS), a = l && "object" == typeof l ? ey({}, l) : {};
                    for (let [e, t] of r)a[e] = {
                        url: t,
                        cachedAt: i
                    };
                    ej(eS, a);
                }(t, l), r;
            })();
            return "highquality" === i ? tA(y.map((e)=>{
                let t = r[e.id];
                return ta({
                    id: `hq:${e.id}`,
                    type: "url",
                    mediaType: "genre",
                    link: w(`hq:${e.id}`),
                    title: Widget.i18n(e.title),
                    subtitle: `${Widget.i18n("精品歌单")} · ${Widget.i18n(e.subtitle)}`,
                    genreTitle: Widget.i18n(e.title)
                }, t ? {
                    posterPath: t,
                    coverUrl: t
                } : {});
            }), e) : tA(y.map((e)=>{
                let t = r[e.id];
                return ta({
                    id: e.id,
                    type: "url",
                    mediaType: "genre",
                    link: w(e.id),
                    title: Widget.i18n(e.title),
                    subtitle: Widget.i18n(e.subtitle),
                    genreTitle: Widget.i18n(e.title)
                }, t ? {
                    posterPath: t,
                    coverUrl: t
                } : {});
            }), e);
        }
        let o = tb(e), s = e.section || "albums";
        if (n.startsWith("style:") && M(n.slice(6))) {
            let e = n.slice(6);
            if ("songs" === s) {
                let r = yield e2("/api/style-tag/home/song", {
                    tagId: e,
                    cursor: o,
                    size: 30,
                    sort: 0
                }, t), l = (Array.isArray(null == (i = r.data) ? void 0 : i.songs) ? r.data.songs : []).map(ei).filter((e)=>null !== e), a = em(l.map(es));
                return tP(t, l, a), a;
            }
            if ("artists" === s) {
                let i = yield e2("/api/style-tag/home/artist", {
                    tagId: e,
                    cursor: o,
                    size: 30,
                    sort: 0
                }, t);
                return em((Array.isArray(null == (r = i.data) ? void 0 : r.artists) ? i.data.artists : []).map(Y).filter((e)=>null !== e && !!e.id).map((e)=>ef(e)));
            }
            let [u, d] = yield Promise.allSettled([
                e2("/api/style-tag/home/album", {
                    tagId: e,
                    cursor: o,
                    size: 15,
                    sort: 0
                }, t),
                e2("/api/style-tag/home/playlist", {
                    tagId: e,
                    cursor: o,
                    size: 15,
                    sort: 0
                }, t)
            ]), c = [];
            if ("fulfilled" === u.status) for (let e of (Array.isArray(null == (l = u.value.data) ? void 0 : l.albums) ? u.value.data.albums : []).map(ee).filter((e)=>null !== e))c.push(eu(e));
            if ("fulfilled" === d.status) for (let e of (Array.isArray(null == (a = d.value.data) ? void 0 : a.playlist) ? d.value.data.playlist : []).map(et).filter((e)=>null !== e))c.push(ed(e));
            if (!c.length && "rejected" === u.status) throw u.reason;
            return em(c);
        }
        if (n.startsWith("hq:")) {
            let i = n.slice(3) || "全部";
            if ("artists" === s) {
                let e = yield tw(i, o, t);
                if (null == e ? void 0 : e.length) return e;
            }
            let r = yield e2("/api/playlist/highquality/list", {
                cat: i,
                limit: 60,
                lasttime: 0,
                total: !0
            }, t), l = (Array.isArray(r.playlists) ? r.playlists : []).map(et).filter((e)=>null !== e);
            if ("songs" === s || "artists" === s) {
                let i = l[0];
                if (!i) return [];
                let { tracks: r } = yield tS(i.id, t, 60);
                if ("artists" === s) return tA((yield tU(r, t)), e);
                let a = em(r.map(es));
                return tP(t, r, a), tA(a, e);
            }
            return tA(em(l.map(ed)), e);
        }
        if ("artists" === s) {
            let e = yield tw(n, o, t);
            if (null == e ? void 0 : e.length) return e;
        }
        let u = yield e1("/api/playlist/list", {
            cat: n,
            order: "hot",
            limit: 30,
            offset: o,
            total: !0
        }, t), d = (Array.isArray(u.playlists) ? u.playlists : []).map(et).filter((e)=>null !== e);
        if ("songs" === s || "artists" === s) {
            let e = d[0];
            if (!e) return [];
            let { tracks: i } = yield tS(e.id, t, 60);
            if ("artists" === s) return tU(i, t);
            let r = em(i.map(es));
            return tP(t, i, r), r;
        }
        return em(d.map(ed));
    })();
}), tp = e6(function(e, t) {
    return tl(function*() {
        let i = tk((e.radioId || "").trim(), P);
        if (!i) {
            let i = [
                {
                    id: "fm:DEFAULT",
                    type: "url",
                    mediaType: "radio",
                    link: T("fm:DEFAULT"),
                    title: Widget.i18n("私人漫游 · 默认"),
                    subtitle: Widget.i18n("根据你的听歌口味持续推荐（需配置 Cookie）")
                },
                {
                    id: "fm:FAMILIAR",
                    type: "url",
                    mediaType: "radio",
                    link: T("fm:FAMILIAR"),
                    title: Widget.i18n("私人漫游 · 熟悉"),
                    subtitle: Widget.i18n("重温你熟悉和喜欢的旋律（需配置 Cookie）")
                },
                {
                    id: "fm:EXPLORE",
                    type: "url",
                    mediaType: "radio",
                    link: T("fm:EXPLORE"),
                    title: Widget.i18n("私人漫游 · 探索"),
                    subtitle: Widget.i18n("发现新鲜小众好音乐（需配置 Cookie）")
                },
                {
                    id: "fm:SCENE_EXERCISE",
                    type: "url",
                    mediaType: "radio",
                    link: T("fm:SCENE_EXERCISE"),
                    title: Widget.i18n("场景漫游 · 运动"),
                    subtitle: Widget.i18n("高燃节奏伴你运动（需配置 Cookie）")
                },
                {
                    id: "fm:SCENE_FOCUS",
                    type: "url",
                    mediaType: "radio",
                    link: T("fm:SCENE_FOCUS"),
                    title: Widget.i18n("场景漫游 · 专注"),
                    subtitle: Widget.i18n("沉浸工作与学习氛围（需配置 Cookie）")
                },
                {
                    id: "fm:SCENE_NIGHT",
                    type: "url",
                    mediaType: "radio",
                    link: T("fm:SCENE_NIGHT"),
                    title: Widget.i18n("场景漫游 · 深夜情绪"),
                    subtitle: Widget.i18n("治愈深夜情绪的私藏歌单（需配置 Cookie）")
                },
                {
                    id: "heart",
                    type: "url",
                    mediaType: "radio",
                    link: T("heart"),
                    title: Widget.i18n("心动模式"),
                    subtitle: Widget.i18n("以我喜欢的音乐为种子智能推荐（需配置 Cookie）")
                },
                {
                    id: "sport",
                    type: "url",
                    mediaType: "radio",
                    link: T("sport"),
                    title: Widget.i18n("跑步漫游"),
                    subtitle: Widget.i18n("按 160 BPM 步频推荐的动感节奏")
                },
                {
                    id: "radar",
                    type: "url",
                    mediaType: "radio",
                    link: T("radar"),
                    title: Widget.i18n("私人雷达"),
                    subtitle: Widget.i18n("每日更新的个性化精选电台")
                }
            ];
            try {
                let e = yield e1("/api/toplist/detail", {}, t);
                for (let t of (Array.isArray(e.list) ? e.list : []).map(et).filter((e)=>null !== e).slice(0, 8))i.push(ta({
                    id: `pl:${t.id}`,
                    type: "url",
                    mediaType: "radio",
                    link: T(`pl:${t.id}`),
                    title: t.name
                }, t.owner ? {
                    subtitle: t.owner
                } : {}, t.imageUrl ? {
                    posterPath: t.imageUrl,
                    coverUrl: t.imageUrl
                } : {}));
            } catch (e) {}
            return tA(i, e);
        }
        let r = [], l = tM[i];
        if (l) {
            let [e, i] = yield Promise.allSettled([
                tT(l.mode, l.subMode, t),
                tT(l.mode, l.subMode, t)
            ]);
            if ("fulfilled" === e.status && r.push(...e.value), "fulfilled" === i.status && r.push(...i.value), !r.length && "rejected" === e.status) throw e.reason;
        } else if ("heart" === i) r = yield tl(function*() {
            let { uid: e } = yield e8(t), i = yield e1("/api/user/playlist", {
                uid: e,
                limit: 30,
                offset: 0
            }, t), r = (Array.isArray(i.playlist) ? i.playlist : []).find((e)=>5 === Number(e.specialType)), l = (null == r ? void 0 : r.id) ? String(r.id) : "";
            if (!l) throw Error(Widget.i18n("未找到「我喜欢的音乐」歌单，无法开启心动模式"));
            let { tracks: a } = yield tS(l, t, 50), n = a[Math.floor(Math.random() * a.length)];
            if (!n) throw Error(Widget.i18n("「我喜欢的音乐」为空，请先收藏几首歌曲再使用心动模式"));
            let o = yield e2("/api/playmode/intelligence/list", {
                songId: n.id,
                startMusicId: n.id,
                playlistId: l,
                type: "fromPlayOne",
                count: 30
            }, t), s = (Array.isArray(o.data) ? o.data : []).map((e)=>ei(null == e ? void 0 : e.songInfo)).filter((e)=>null !== e);
            return s.length ? s : a;
        })();
        else if ("sport" === i) r = yield tl(function*() {
            var e;
            let i = yield Promise.allSettled([
                e2("/api/radio/sport/get", {
                    bpm: 160
                }, t),
                e2("/api/radio/sport/get", {
                    bpm: 160
                }, t),
                e2("/api/radio/sport/get", {
                    bpm: 160
                }, t)
            ]), r = [];
            for (let e of i)if ("fulfilled" === e.status && Array.isArray(e.value.data)) for (let t of e.value.data){
                let e = ei(t);
                e && r.push(e);
            }
            if (!r.length && (null == (e = i[0]) ? void 0 : e.status) === "rejected") throw i[0].reason;
            return r;
        })();
        else if ("radar" === i) r = (yield tS("3136952023", t, 60)).tracks;
        else if (i.startsWith("pl:") && M(i.slice(3))) r = (yield tS(i.slice(3), t, 60)).tracks;
        else if (i.startsWith("dj:") && M(i.slice(3))) {
            let { programs: r } = yield tI(i.slice(3), t, 60), l = em(r.map(ep));
            return ex(t, l), tA(l, e);
        } else M(i) && (r = (yield tS(i, t, 60)).tracks);
        let a = e.section || "songs";
        if ("artists" === a) return tA((yield tU(r, t)), e);
        if ("albums" === a) return tA(em(r.flatMap((e)=>{
            var t;
            return (null == (t = e.album) ? void 0 : t.id) ? [
                eu({
                    id: e.album.id,
                    name: e.album.name,
                    imageUrl: e.album.imageUrl || e.imageUrl,
                    artists: e.artists
                })
            ] : [];
        })), e);
        let n = em(r.map(es));
        return tP(t, r, n), tA(n, e);
    })();
}), tf = e6(function(e, t) {
    return tl(function*() {
        let i = e.category || "recommend", r = tb(e);
        if ("programs" === i) {
            let e = yield e2("/api/program/toplist/v1", {
                limit: 30,
                offset: r
            }, t), i = em((Array.isArray(e.toplist) ? e.toplist : []).map((e)=>el(null == e ? void 0 : e.program)).filter((e)=>null !== e).map(ep));
            return ex(t, i), i;
        }
        if ("hot" === i) {
            let e = yield e2("/api/djradio/hot/v1", {
                limit: 30,
                offset: r
            }, t);
            return em((Array.isArray(e.djRadios) ? e.djRadios : []).map(er).filter((e)=>null !== e).map(ec));
        }
        if ("toplist_hot" === i || "toplist_new" === i) {
            let e = yield e2("/api/djradio/toplist", {
                type: +("toplist_hot" === i),
                limit: 30,
                offset: r
            }, t);
            return em((Array.isArray(e.toplist) ? e.toplist : []).map(er).filter((e)=>null !== e).map(ec));
        }
        let l = yield e2("/api/djradio/recommend/v1", {}, t);
        return tA(em((Array.isArray(l.djRadios) ? l.djRadios : []).map(er).filter((e)=>null !== e).map(ec)), e);
    })();
}), tm = e6(function(e, t) {
    return tl(function*() {
        let i = (e.peopleId || "").trim(), r = tb(e);
        if (!i) {
            var l, a;
            let i = "ZH" === (l = e.area) || "EA" === l || "JP" === l || "KR" === l || "OTHER" === l ? l : "ALL", n = "MALE" === (a = e.artistType) || "FEMALE" === a || "BAND" === a ? a : "ALL";
            if ("ALL" !== i || "ALL" !== n) {
                let e = yield e2("/api/v1/artist/list", {
                    area: c[i],
                    type: p[n],
                    limit: 30,
                    offset: r,
                    total: !0
                }, t);
                return em((Array.isArray(e.artists) ? e.artists : []).map(Y).filter((e)=>null !== e && !!e.id).map((e)=>ef(e)));
            }
            let o = yield e1("/api/artist/top", {
                limit: 30,
                offset: r
            }, t);
            return em((Array.isArray(o.artists) ? o.artists : []).map(Y).filter((e)=>null !== e && !!e.id).map((e)=>ef(e)));
        }
        if (!M(i)) return [];
        if ("profile" === e.section) {
            let [e, r] = yield Promise.allSettled([
                e1(`/api/v1/artist/${i}`, {}, t),
                e2("/api/artist/introduction", {
                    id: i
                }, t, {
                    timeout: 6
                })
            ]);
            if ("rejected" === e.status) throw e.reason;
            let l = Y(e.value.artist);
            if (!l) return [];
            let a = e.value.artist || {}, n = ("fulfilled" === r.status && "string" == typeof r.value.briefDesc ? r.value.briefDesc.trim() : "") || ("string" == typeof a.briefDesc ? a.briefDesc.trim() : ""), o = Number(a.musicSize) || 0, s = Number(a.albumSize) || 0, u = [
                o > 0 ? `${o} ${Widget.i18n("首歌曲")}` : "",
                s > 0 ? `${s} ${Widget.i18n("张专辑")}` : ""
            ].filter(Boolean).join(" · "), d = [];
            if ("fulfilled" === r.status && Array.isArray(r.value.introduction)) for (let e of r.value.introduction.slice(0, 3)){
                let t = "string" == typeof (null == e ? void 0 : e.ti) ? e.ti.trim() : "", i = "string" == typeof (null == e ? void 0 : e.txt) ? e.txt.trim() : "";
                t && i && d.push(`${t}\n${i}`);
            }
            return [
                ef(l, [
                    u,
                    n,
                    ...d
                ].filter(Boolean).join("\n\n") || void 0)
            ];
        }
        if ("albums" === e.section) {
            let e = yield e1(`/api/artist/albums/${i}`, {
                limit: 30,
                offset: r
            }, t);
            return em((Array.isArray(e.hotAlbums) ? e.hotAlbums : []).map(ee).filter((e)=>null !== e).map(eu));
        }
        if ("artists" === e.section) try {
            let r = yield e1("/api/discovery/simiArtist", {
                artistid: i
            }, t, {
                method: "POST"
            }), l = (Array.isArray(r.artists) ? r.artists : []).map(Y).filter((e)=>null !== e && !!e.id && e.id !== i);
            return tA(em(l.map((e)=>ef(e))), e);
        } catch (e) {
            return [];
        }
        if (0 === r) {
            let e = yield e1(`/api/v1/artist/${i}`, {}, t), r = (Array.isArray(e.hotSongs) ? e.hotSongs : []).map(ei).filter((e)=>null !== e);
            if (r.length) {
                let e = em(r.map(es));
                return tP(t, r, e), e.slice(0, 30);
            }
        }
        let n = yield e1("/api/v1/artist/songs", {
            id: i,
            order: "hot",
            limit: 30,
            offset: r
        }, t, {
            method: "POST"
        }), o = (Array.isArray(n.songs) ? n.songs : []).map(ei).filter((e)=>null !== e), s = em(o.map(es));
        return tP(t, o, s), s;
    })();
}), ty = e6(function(e, t) {
    return tl(function*() {
        var i, r, l, a;
        let n = e.tab || "liked", o = tb(e), { uid: s } = yield e8(t);
        if ("recent_songs" === n) {
            let i = yield e2("/api/play-record/song/list", {
                limit: 100
            }, t), l = (Array.isArray(null == (r = i.data) ? void 0 : r.list) ? i.data.list : []).map((e)=>ei(null == e ? void 0 : e.data)).filter((e)=>null !== e), a = em(l.map(es));
            return tP(t, l, a), tA(a, e);
        }
        if ("recent_albums" === n) {
            let i = yield e2("/api/play-record/album/list", {
                limit: 100
            }, t);
            return tA(em((Array.isArray(null == (l = i.data) ? void 0 : l.list) ? i.data.list : []).map((e)=>ee(null == e ? void 0 : e.data)).filter((e)=>null !== e).map(eu)), e);
        }
        if ("recent_playlists" === n) {
            let i = yield e2("/api/play-record/playlist/list", {
                limit: 100
            }, t);
            return tA(em((Array.isArray(null == (a = i.data) ? void 0 : a.list) ? i.data.list : []).map((e)=>et(null == e ? void 0 : e.data)).filter((e)=>null !== e).map(ed)), e);
        }
        if ("sub_albums" === n) {
            let e = yield e2("/api/album/sublist", {
                limit: 30,
                offset: o,
                total: !0
            }, t);
            return em((Array.isArray(e.data) ? e.data : []).map(ee).filter((e)=>null !== e).map(eu));
        }
        if ("sub_artists" === n) {
            let e = yield e2("/api/artist/sublist", {
                limit: 30,
                offset: o,
                total: !0
            }, t);
            return em((Array.isArray(e.data) ? e.data : []).map(Y).filter((e)=>null !== e && !!e.id).map((e)=>ef(e)));
        }
        if ("sub_podcasts" === n) {
            let e = yield e2("/api/djradio/get/subed", {
                limit: 30,
                offset: o,
                total: !0
            }, t);
            return em((Array.isArray(e.djRadios) ? e.djRadios : []).map(er).filter((e)=>null !== e).map(ec));
        }
        if ("cloud" === n) {
            let e = yield e2("/api/v1/cloud/get", {
                limit: 30,
                offset: o
            }, t), i = [];
            for (let t of Array.isArray(e.data) ? e.data : []){
                let e = ei(t.simpleSong);
                if (e) {
                    i.push(e);
                    continue;
                }
                let r = t.songId ? String(t.songId) : "";
                M(r) && i.push({
                    id: r,
                    name: t.songName || r,
                    artists: t.artist ? [
                        {
                            id: "",
                            name: t.artist
                        }
                    ] : [],
                    album: t.album ? {
                        id: "",
                        name: t.album
                    } : void 0,
                    duration: 0
                });
            }
            let r = em(i.map(es));
            return tP(t, i, r), r;
        }
        if ("recent_week" === n || "recent_all" === n) {
            let i = +("recent_week" === n), r = yield e1("/api/v1/play/record", {
                uid: s,
                type: i
            }, t, {
                method: "POST"
            }), l = 1 === i ? r.weekData : r.allData, a = (Array.isArray(l) ? l : []).map((e)=>ei(null == e ? void 0 : e.song)).filter((e)=>null !== e), o = em(a.map(es));
            return tP(t, a, o), tA(o, e);
        }
        let u = yield e1("/api/user/playlist", {
            uid: s,
            limit: 30,
            offset: "playlists" === n ? o : 0
        }, t), d = Array.isArray(u.playlist) ? u.playlist : [];
        if ("playlists" === n) return em(d.map(et).filter((e)=>null !== e).map(ed));
        let c = null != (i = d.find((e)=>5 === Number(e.specialType))) ? i : d[0], p = (null == c ? void 0 : c.id) ? String(c.id) : "";
        if (!p) return [];
        let { tracks: f } = yield tS(p, t, 300), m = em(f.map(es));
        return tP(t, f, m), tA(m, e);
    })();
}), tg = e6(function(e, t) {
    return tl(function*() {
        var i, r, l, a, n, o, s, u, d, c, p;
        let f = (e.keyword || "").trim();
        if (!f) return tl(function*() {
            try {
                let i = yield e2("/api/hotsearchlist/get", {}, t, {
                    timeout: 10
                }), r = Array.isArray(i.data) ? i.data : [], l = [];
                return r.forEach((e, t)=>{
                    let i = "string" == typeof (null == e ? void 0 : e.searchWord) ? e.searchWord.trim() : "";
                    if (!i) return;
                    let r = t + 1, a = "string" == typeof e.content ? e.content.trim() : "", n = Number(e.score) || 0, o = a || (n > 0 ? `${Widget.i18n("热搜")} · ${n}` : Widget.i18n("网易云热搜榜")), s = N("string" == typeof e.iconUrl ? e.iconUrl : void 0);
                    l.push(ta({
                        id: `hot:${r}`,
                        type: "url",
                        mediaType: "playlist",
                        link: U(i),
                        title: `${r}. ${i}`,
                        subtitle: o
                    }, s ? {
                        posterPath: s,
                        coverUrl: s
                    } : {}));
                }), tA(l, e);
            } catch (e) {
                return [];
            }
        })();
        let y = e.kind || "all", g = th(e.page), v = tb(e);
        if ("voices" === y) {
            let e = yield e2("/api/search/voice/get", {
                keyword: f,
                scene: "normal",
                limit: 30,
                offset: v
            }, t), i = em((Array.isArray(null == (r = e.data) ? void 0 : r.resources) ? e.data.resources : []).map((e)=>el(null == e ? void 0 : e.baseInfo)).filter((e)=>null !== e).map(ep));
            return ex(t, i), i;
        }
        if ("all" === y) {
            if (1 === g && 0 === v) {
                let [e, i, r, l] = yield Promise.allSettled([
                    e1("/api/cloudsearch/pc", {
                        s: f,
                        type: m.songs,
                        limit: 20,
                        offset: 0,
                        total: !0
                    }, t, {
                        method: "POST"
                    }),
                    e1("/api/cloudsearch/pc", {
                        s: f,
                        type: m.artists,
                        limit: 4,
                        offset: 0,
                        total: !0
                    }, t, {
                        method: "POST"
                    }),
                    e1("/api/cloudsearch/pc", {
                        s: f,
                        type: m.albums,
                        limit: 4,
                        offset: 0,
                        total: !0
                    }, t, {
                        method: "POST"
                    }),
                    e1("/api/cloudsearch/pc", {
                        s: f,
                        type: m.playlists,
                        limit: 4,
                        offset: 0,
                        total: !0
                    }, t, {
                        method: "POST"
                    })
                ]), u = [], d = [];
                if ("fulfilled" === i.status) for (let e of (Array.isArray(null == (a = i.value.result) ? void 0 : a.artists) ? i.value.result.artists : []).map(Y).filter((e)=>null !== e && !!e.id))u.push(ef(e));
                if ("fulfilled" === r.status) for (let e of (Array.isArray(null == (n = r.value.result) ? void 0 : n.albums) ? r.value.result.albums : []).map(ee).filter((e)=>null !== e))u.push(eu(e));
                if ("fulfilled" === e.status) for (let t of (Array.isArray(null == (o = e.value.result) ? void 0 : o.songs) ? e.value.result.songs : []).map(ei).filter((e)=>null !== e))d.push(t), u.push(es(t));
                if ("fulfilled" === l.status) for (let e of (Array.isArray(null == (s = l.value.result) ? void 0 : s.playlists) ? l.value.result.playlists : []).map(et).filter((e)=>null !== e))u.push(ed(e));
                if (!u.length && "rejected" === e.status) throw e.reason;
                let c = em(u);
                return tP(t, d, c), c;
            }
            let e = Math.max(20, (g - 1) * 20), i = yield e1("/api/cloudsearch/pc", {
                s: f,
                type: m.songs,
                limit: 20,
                offset: e,
                total: !0
            }, t, {
                method: "POST"
            }), r = (Array.isArray(null == (l = i.result) ? void 0 : l.songs) ? i.result.songs : []).map(ei).filter((e)=>null !== e), u = em(r.map(es));
            return tP(t, r, u), u;
        }
        let h = m[y], b = yield e1("/api/cloudsearch/pc", {
            s: f,
            type: h,
            limit: 30,
            offset: v,
            total: !0
        }, t, {
            method: "POST"
        });
        if ("songs" === y || "lyrics" === y) {
            let e = Array.isArray(null == (u = b.result) ? void 0 : u.songs) ? b.result.songs : [], i = [], r = [];
            for (let t of e){
                let e = ei(t);
                if (!e) continue;
                i.push(e);
                let l = es(e);
                if ("lyrics" === y && Array.isArray(null == t ? void 0 : t.lyrics) && t.lyrics.length) {
                    let e = t.lyrics.slice(0, 3).map((e)=>"string" == typeof e ? e.replace(/<[^>]+>/g, "").trim() : "").filter(Boolean).join("\n");
                    e && (l.description = e);
                }
                r.push(l);
            }
            let l = em(r);
            return tP(t, i, l), l;
        }
        return "albums" === y ? em((Array.isArray(null == (d = b.result) ? void 0 : d.albums) ? b.result.albums : []).map(ee).filter((e)=>null !== e).map(eu)) : "artists" === y ? em((Array.isArray(null == (c = b.result) ? void 0 : c.artists) ? b.result.artists : []).map(Y).filter((e)=>null !== e && !!e.id).map((e)=>ef(e))) : "dj" === y ? em((Array.isArray(null == (p = b.result) ? void 0 : p.djRadios) ? b.result.djRadios : []).map(er).filter((e)=>null !== e).map(ec)) : em((Array.isArray(null == (i = b.result) ? void 0 : i.playlists) ? b.result.playlists : []).map(et).filter((e)=>null !== e).map(ed));
    })();
}), tv = e6(function(e, t) {
    return tl(function*() {
        var i, r;
        let l = function(e) {
            if (e.link) {
                let t = O(e.link);
                if ((null == t ? void 0 : t.kind) === "song") return t.id;
            }
            let t = (e.id || "").trim();
            if (M(t)) return t;
            let i = O(t);
            return (null == i ? void 0 : i.kind) === "song" ? i.id : "";
        }(e);
        if (!l) {
            let r = [
                e.title || e.episodeName || "",
                e.seriesName || ""
            ].map((e)=>e.trim()).filter(Boolean).join(" ").trim();
            if (!r) return [];
            let a = yield e1("/api/cloudsearch/pc", {
                s: r,
                type: m.songs,
                limit: 1,
                offset: 0,
                total: !0
            }, t, {
                method: "POST"
            }), n = Array.isArray(null == (i = a.result) ? void 0 : i.songs) ? ei(a.result.songs[0]) : null;
            if (!n) return [];
            l = n.id;
        }
        let a = yield (r = l, eq(function*() {
            return e2("/api/song/lyric", {
                id: r,
                tv: -1,
                lv: -1,
                rv: -1,
                kv: -1,
                _nmclfl: 1
            }, t, {
                timeout: 10
            });
        })());
        return function(e, t) {
            var i, r, l;
            let a = te(null == (i = t.lrc) ? void 0 : i.lyric), n = te(null == (r = t.tlyric) ? void 0 : r.lyric), o = te(null == (l = t.romalrc) ? void 0 : l.lyric), s = [];
            if (a && n) {
                let t = function(e, t) {
                    let i = tt(e), r = tt(t);
                    if (!i.lines.length || !r.lines.length) return "";
                    let l = [
                        ...i.metadata
                    ], a = 0;
                    for (let e of i.lines){
                        for(l.push(`${e.timestamp}${e.text}`); a < r.lines.length && r.lines[a].timeMs < e.timeMs - 250;)a++;
                        let t = "", i = 251, n = a;
                        for(; n < r.lines.length && r.lines[n].timeMs <= e.timeMs + 250;){
                            let l = Math.abs(r.lines[n].timeMs - e.timeMs);
                            l < i && (i = l, t = r.lines[n].text), n++;
                        }
                        t && t !== e.text && l.push(`${e.timestamp}${t}`);
                    }
                    return l.join("\n");
                }(a, n);
                t && s.push({
                    id: `ncm:lyric:${e}:bilingual`,
                    title: Widget.i18n("双语歌词（原文 + 译文）"),
                    lang: "zh-CN",
                    url: ti(t)
                });
            }
            return a && s.push({
                id: `ncm:lyric:${e}:orig`,
                title: Widget.i18n("原文歌词"),
                lang: n ? "und" : "zh-CN",
                url: ti(a)
            }), n && s.push({
                id: `ncm:lyric:${e}:tlyric`,
                title: Widget.i18n("中文翻译歌词"),
                lang: "zh-CN",
                url: ti(n)
            }), o && s.push({
                id: `ncm:lyric:${e}:romalrc`,
                title: Widget.i18n("罗马音歌词"),
                lang: "und",
                url: ti(o)
            }), s;
        }(l, a);
    })();
});
function th(e) {
    let t = Number(e);
    return Number.isFinite(t) && t >= 1 ? Math.floor(t) : 1;
}
function tb(e, t = 30) {
    let i = Number(e.offset);
    return void 0 !== e.offset && "" !== e.offset && Number.isFinite(i) && i >= 0 ? Math.floor(i) : (th(e.page) - 1) * t;
}
function tA(e, t, i = 30) {
    let r = tb(t, i);
    return e.slice(r, r + i);
}
function tk(e, t) {
    return e.startsWith(t) ? e.slice(t.length) : e;
}
function tP(e, t, i) {
    ex(e, i, t.map((e)=>{
        var t;
        return ta({
            id: e.id
        }, e.mvId ? {
            mvId: e.mvId
        } : {}, (null == (t = e.album) ? void 0 : t.id) ? {
            albumId: e.album.id
        } : {});
    }));
}
function tS(e, t) {
    return tl(function*(e, t, i = 300) {
        var r;
        let l = (yield e1("/api/v6/playlist/detail", {
            id: e,
            n: 100000,
            s: 0
        }, t, {
            method: "POST"
        })).playlist, a = null != (r = et(l)) ? r : {
            id: e,
            name: e
        }, n = (Array.isArray(null == l ? void 0 : l.tracks) ? l.tracks : []).map(ei).filter((e)=>null !== e), o = new Map(n.map((e)=>[
                e.id,
                e
            ])), s = (Array.isArray(null == l ? void 0 : l.trackIds) ? l.trackIds : []).map((e)=>(null == e ? void 0 : e.id) !== void 0 ? String(e.id) : "").filter((e)=>M(e)).slice(0, i);
        if (!s.length) return {
            playlist: a,
            tracks: n.slice(0, i)
        };
        let u = s.filter((e)=>!o.has(e));
        if (u.length) for (let e of yield e5(u, t))o.set(e.id, e);
        let d = [];
        for (let e of s){
            let t = o.get(e);
            t && d.push(t);
        }
        return {
            playlist: a,
            tracks: d
        };
    }).apply(this, arguments);
}
function tI(e, t) {
    return tl(function*(e, t, i = 100) {
        var r;
        let [l, a] = yield Promise.allSettled([
            e2("/api/djradio/v2/get", {
                id: e
            }, t),
            e2("/api/dj/program/byradio", {
                radioId: e,
                limit: i,
                offset: 0,
                asc: !1
            }, t)
        ]), n = null != (r = er("fulfilled" === l.status ? l.value.data : void 0)) ? r : {
            id: e,
            name: e
        }, o = ("fulfilled" === a.status && Array.isArray(a.value.programs) ? a.value.programs : []).map(el).filter((e)=>null !== e).map((e)=>tn(ta({}, e), {
                host: e.host || n.host,
                radioName: e.radioName || n.name,
                imageUrl: e.imageUrl || n.imageUrl
            }));
        if (!o.length && "rejected" === l.status && "rejected" === a.status) throw l.reason;
        return {
            radio: n,
            programs: o
        };
    }).apply(this, arguments);
}
function tC(e, t, i) {
    let r = [
        i,
        e.subtitle || ""
    ].filter(Boolean).join(" · ") || void 0;
    return ta({}, e, r ? {
        subtitle: r
    } : {}, t ? {
        backdropPath: t
    } : {}, !e.posterPath && t ? {
        posterPath: t
    } : {}, t ? {
        coverUrl: t
    } : {});
}
function tU(e, t) {
    return tl(function*() {
        var i;
        let r = [], l = new Set(), a = new Map();
        for (let t of e){
            let e = t.imageUrl || (null == (i = t.album) ? void 0 : i.imageUrl);
            for (let i of t.artists)!i.id || l.has(i.id) || (l.add(i.id), r.push(i), e && !a.has(i.id) && a.set(i.id, e));
        }
        let n = r.filter((e)=>!e.imageUrl).map((e)=>e.id), o = n.length ? yield eq(function*() {
            let e = Array.from(new Set(n.filter((e)=>/^\d+$/.test(e)))).slice(0, 30);
            if (!e.length) return {};
            let i = function(e = Date.now()) {
                let t = eO(eI);
                if (!t || "object" != typeof t) return {};
                let i = {};
                for (let [r, l] of Object.entries(t))l && "string" == typeof l.url && "number" == typeof l.cachedAt && e - l.cachedAt <= 604800000 && (i[r] = l.url);
                return i;
            }(), r = {}, l = [];
            for (let t of e)i[t] ? r[t] = i[t] : l.push(t);
            if (!l.length) return r;
            let a = {}, o = [];
            for(let e = 0; e < l.length; e += 15)o.push(l.slice(e, e + 15));
            let s = yield Promise.allSettled(o.map((e)=>{
                let i = {};
                for (let t of e)i[`/api/v1/artist/${t}`] = "{}";
                return e2("/api/batch", i, t, {
                    timeout: 10
                });
            }));
            for(let e = 0; e < o.length; e++){
                let t = s[e];
                if ("fulfilled" === t.status && t.value) for (let i of o[e]){
                    let e = t.value[`/api/v1/artist/${i}`], l = null == e ? void 0 : e.artist, n = (null == l ? void 0 : l.img1v1Url) || (null == l ? void 0 : l.picUrl) || (null == l ? void 0 : l.avatar), o = N("string" == typeof n ? n : void 0);
                    o && (r[i] = o, a[i] = o);
                }
            }
            return Object.keys(a).length && eH(t, a), r;
        })() : {}, s = {}, u = r.map((e)=>{
            let t = e.imageUrl || o[e.id] || a.get(e.id);
            return e.imageUrl && (s[e.id] = e.imageUrl), ef(ta({}, e, t ? {
                imageUrl: t
            } : {}));
        });
        return Object.keys(s).length && eH(t, s), em(u);
    })();
}
function tw(e, t, i) {
    return tl(function*() {
        let r = y.find((t)=>t.id === e);
        if (!r) return null;
        if (r.styleTagId) try {
            var l;
            let e = yield e2("/api/style-tag/home/artist", {
                tagId: r.styleTagId,
                cursor: t,
                size: 30,
                sort: 0
            }, i, {
                timeout: 8
            }), a = (Array.isArray(null == (l = e.data) ? void 0 : l.artists) ? e.data.artists : []).map(Y).filter((e)=>null !== e && !!e.id);
            if (a.length) {
                let e = {};
                for (let t of a)t.imageUrl && (e[t.id] = t.imageUrl);
                return eH(i, e), em(a.map((e)=>ef(e)));
            }
        } catch (e) {}
        if (r.artistArea) try {
            let e = yield e2("/api/v1/artist/list", {
                area: c[r.artistArea],
                type: -1,
                limit: 30,
                offset: t,
                total: !0
            }, i, {
                timeout: 8
            }), l = (Array.isArray(e.artists) ? e.artists : []).map(Y).filter((e)=>null !== e && !!e.id);
            if (l.length) {
                let e = {};
                for (let t of l)t.imageUrl && (e[t.id] = t.imageUrl);
                return eH(i, e), em(l.map((e)=>ef(e)));
            }
        } catch (e) {}
        return null;
    })();
}
function tT(e, t, i) {
    return tl(function*() {
        if (!R(i.cookie).hasMusicU) throw Error(Widget.i18n("私人漫游需要配置网易云音乐 Cookie（含 MUSIC_U）"));
        let r = yield e2("/api/v1/radio/get", {
            mode: e,
            subMode: t,
            limit: 10
        }, i);
        return (Array.isArray(r.data) ? r.data : []).map(ei).filter((e)=>null !== e);
    })();
}
let tM = {
    "fm:DEFAULT": {
        mode: "DEFAULT",
        subMode: ""
    },
    "fm:FAMILIAR": {
        mode: "FAMILIAR",
        subMode: ""
    },
    "fm:EXPLORE": {
        mode: "EXPLORE",
        subMode: ""
    },
    "fm:SCENE_EXERCISE": {
        mode: "SCENE_RCMD",
        subMode: "EXERCISE"
    },
    "fm:SCENE_FOCUS": {
        mode: "SCENE_RCMD",
        subMode: "FOCUS"
    },
    "fm:SCENE_NIGHT": {
        mode: "SCENE_RCMD",
        subMode: "NIGHT_EMO"
    }
};
function tO(e, t, i, r, l, a, n) {
    try {
        var o = e[a](n), s = o.value;
    } catch (e) {
        i(e);
        return;
    }
    o.done ? t(s) : Promise.resolve(s).then(r, l);
}
function tj(e) {
    return function() {
        var t = this, i = arguments;
        return new Promise(function(r, l) {
            var a = e.apply(t, i);
            function n(e) {
                tO(a, r, l, n, o, "next", e);
            }
            function o(e) {
                tO(a, r, l, n, o, "throw", e);
            }
            n(void 0);
        });
    };
}
WidgetMetadata = {
    id: "baranwang.music.netease",
    title: "网易云音乐",
    description: "网易云音乐插件，支持首页推荐、焦点轮播、精品歌单、排行榜、新歌速递、歌单分类与曲风馆、播客电台、私人与场景漫游、歌手主页、搜索、时间轴歌词、个人音乐库与高解析音频播放",
    author: "Baran",
    version: "0.4.3",
    site: "https://github.com/baranwang/rex-widget/tree/main/apps/netease-music",
    requiredVersion: "0.0.7",
    contentType: "music",
    continuousPlay: !0,
    iconurl: "https://s1.music.126.net/style/favicon.ico",
    detailCacheDuration: 60,
    i18n: {
        en: {
            网易云音乐: "NetEase Cloud Music",
            "网易云音乐 (测试)": "NetEase Cloud Music (Dev)",
            "网易云音乐插件，支持首页推荐、焦点轮播、精品歌单、排行榜、新歌速递、歌单分类与曲风馆、播客电台、私人与场景漫游、歌手主页、搜索、时间轴歌词、个人音乐库与高解析音频播放": "NetEase Cloud Music plugin supporting Home, Featured Banners, High-Quality Playlists, Charts, New Releases, Categories & Style Hall, Podcasts, Personal & Scene FM, Artists, Search, Synced Lyrics, My Library, and Hi-Res Audio Playback",
            "网易云音乐插件，支持首页推荐、精品歌单、排行榜、新歌速递、歌单分类与曲风馆、播客电台、私人与场景漫游、歌手主页、搜索、时间轴歌词、个人音乐库与高解析音频播放": "NetEase Cloud Music plugin supporting Home, High-Quality Playlists, Charts, New Releases, Categories & Style Hall, Podcasts, Personal & Scene FM, Artists, Search, Synced Lyrics, My Library, and Hi-Res Audio Playback",
            "网易云音乐 Cookie（可选）": "NetEase Cloud Music Cookie (Optional)",
            "可选。推荐在「模块操作」里点「登录网易云音乐」扫码登录，登录后优先于这里填写的 Cookie；也支持直接粘贴 MUSIC_U 值、完整 Cookie 请求头或 Copy as cURL。不登录可直接使用公开曲库与免费歌曲，登录后解锁每日推荐、历史日推、私人漫游、个人音乐库、动态封面、听歌打卡与黑胶 VIP / 无损音质。": "Optional. Use “Log in to NetEase Cloud Music” under Module Actions to sign in by QR code; a signed-in session takes priority over the Cookie here. You can also paste a raw MUSIC_U token, full Cookie header, or Copy as cURL. Without signing in you get the public catalog and free songs; signing in unlocks Daily Picks, History Picks, Personal FM, My Library, Motion Artwork, Scrobble, and VIP / Lossless quality.",
            登录网易云音乐: "Log in to NetEase Cloud Music",
            退出登录: "Log Out",
            当前没有通过扫码登录: "Not signed in by QR code",
            已退出登录: "Logged out",
            "登录状态已变化，请重试": "Your sign-in has changed. Please try again.",
            "网易云登录已过期，请在模块设置的「模块操作」里点「登录网易云音乐」重新登录": 'NetEase Cloud Music login has expired. Tap "Log in to NetEase Cloud Music" under Module Actions in the module settings to log in again',
            音质偏好: "Audio Quality",
            "无损与 SVIP 高解析音质需要黑胶 VIP / SVIP Cookie，FLAC 在自动模式下优先使用软件解码": "Lossless and SVIP Hi-Res tiers require VIP / SVIP Cookie; standalone FLAC automatically prefers software decoder in Auto mode.",
            "标准 (128k)": "Standard (128k)",
            "较高 (192k)": "Higher (192k)",
            "极高 (320k，兼容性最佳)": "ExHigh (320k, Best Compatibility)",
            "无损 (FLAC，需 VIP)": "Lossless (FLAC, VIP)",
            "Hi-Res (FLAC，需 SVIP)": "Hi-Res (FLAC, SVIP)",
            "高清臻音 (SVIP)": "Spatial Audio HD (jyeffect, SVIP)",
            "沉浸环绕声 (SVIP)": "Immersive Surround (sky, SVIP)",
            "杜比全景声 (SVIP)": "Dolby Atmos (SVIP)",
            "臻音全景声 (SVIP)": "Vivid Surround (SVIP)",
            "超清母带 (SVIP)": "Master Quality (jymaster, SVIP)",
            "VIP 试听片段": "VIP Trial Previews",
            "遇到无完整权限的 VIP 歌曲时，是否允许播放 30 秒试听片段": "Whether to allow playing 30-second trial previews for VIP tracks without full access",
            "跳过试听（仅播放完整歌曲）": "Skip Previews (Full Tracks Only)",
            "允许播放 30 秒试听": "Allow 30s Previews",
            播放器偏好: "Player Preference",
            自动: "Auto",
            "系统播放器 (system)": "System Player (system)",
            "软件解码 (app)": "App Decoder (app)",
            听歌打卡: "Scrobble Listening History",
            "填写 Cookie 后，播放歌曲时上报至网易云听歌记录以更新听歌排行与每日推荐": "When Cookie is set, report playback to NetEase to keep your play ranks and recommendations fresh",
            关闭: "Off",
            "开启（需配置 Cookie）": "On (Requires Cookie)",
            首页推荐: "Home",
            "每日推荐、历史日推、精品歌单与新歌精选": "Daily picks, historical picks, high-quality playlists, and new songs",
            筛选: "Filter",
            全部: "All",
            每日推荐: "Daily Picks",
            历史日推: "History Daily Picks",
            精品歌单: "High-Quality Playlists",
            歌曲: "Songs",
            歌单: "Playlists",
            页码: "Page",
            焦点轮播: "Featured Banners",
            "网易云首页轮播焦点推荐，支持切换客户端来源": "NetEase Cloud Music featured banner picks with selectable client source",
            来源端: "Client Source",
            "iPad（新歌与新碟，推荐）": "iPad (New Songs & Albums, Recommended)",
            "PC（桌面端焦点）": "PC (Desktop Picks)",
            "iPhone（移动端歌单）": "iPhone (Mobile Playlists)",
            "Android（安卓端歌单）": "Android (Android Playlists)",
            排行榜: "Charts",
            官方榜与全球精选榜单: "Official and global music charts",
            "官方榜、全球精选榜单与歌手榜": "Official charts, global charts, and top artists",
            分类: "Category",
            官方榜: "Official Charts",
            全球榜: "Global Charts",
            歌手榜: "Top Artists Chart",
            歌手榜地区: "Artist Chart Region",
            新歌速递: "New Releases",
            最新上架专辑与新歌速递: "Newly released albums and singles",
            地区: "Region",
            新专辑: "New Albums",
            新歌: "New Songs",
            华语: "Chinese",
            欧美: "Western",
            韩国: "Korean",
            日本: "Japanese",
            其他: "Other",
            歌单分类: "Categories",
            "按语种、风格、曲风馆与精品标签浏览": "Browse by playlist categories, Style Hall, and high-quality tags",
            浏览模式: "Browse Mode",
            曲风馆: "Style Hall",
            精品歌单分类: "High-Quality Tags",
            "分类 ID": "Category ID",
            分区: "Section",
            "歌单 / 专辑": "Playlists / Albums",
            专辑: "Albums",
            偏移量: "Offset",
            电台与漫游: "Radio & FM",
            "私人漫游、场景漫游、跑步漫游、心动模式与榜单电台": "Personal FM, Scene FM, Running FM, Heart Mode, and chart stations",
            "电台 ID": "Radio ID",
            播客电台: "Podcasts & Radio",
            "精选播客、热门电台榜与高人气节目": "Featured podcasts, top radio charts, and popular episodes",
            精选播客: "Featured Podcasts",
            热门播客: "Popular Podcasts",
            热门电台榜: "Top Radios",
            新晋电台榜: "Rising Radios",
            热门节目榜: "Top Episodes",
            歌手: "Artists",
            "热门歌手、分类筛选与歌手主页": "Popular artists, category filters, and artist profiles",
            类型: "Type",
            男歌手: "Male",
            女歌手: "Female",
            乐队组合: "Bands & Groups",
            "歌手 ID": "Artist ID",
            歌手分区: "Artist Section",
            资料: "Profile",
            相似歌手: "Similar Artists",
            我的音乐库: "My Library",
            "我喜欢的音乐、个人歌单、云盘、最近播放与收藏（需配置 Cookie）": "Liked songs, playlists, cloud drive, recent plays, and collections (Requires Cookie)",
            我喜欢的音乐: "Liked Songs",
            我的歌单: "My Playlists",
            音乐云盘: "Cloud Drive",
            "最近播放 · 歌曲": "Recently Played · Songs",
            "最近播放 · 专辑": "Recently Played · Albums",
            "最近播放 · 歌单": "Recently Played · Playlists",
            收藏的专辑: "Collected Albums",
            关注的歌手: "Followed Artists",
            订阅的播客电台: "Subscribed Podcasts",
            最近一周听歌排行: "Weekly Top Played",
            所有时间听歌排行: "All-Time Top Played",
            歌词: "Lyrics",
            "网易云音乐时间轴歌词（双语 / 原文 / 译文 / 罗马音）": "NetEase Cloud Music synced lyrics (Bilingual / Original / Translation / Romaji)",
            "双语歌词（原文 + 译文）": "Bilingual Lyrics (Original + Translation)",
            原文歌词: "Original Lyrics",
            中文翻译歌词: "Chinese Translation",
            罗马音歌词: "Romaji Lyrics",
            搜索: "Search",
            "搜索歌曲、歌词、专辑、歌手、歌单、播客电台与声音（留空展示热搜榜）": "Search songs, lyrics, albums, artists, playlists, podcasts, and episodes (leave empty for Hot Search)",
            "搜索歌曲、专辑、歌手、歌单与播客电台": "Search songs, albums, artists, playlists, and podcasts",
            结果类型: "Result Type",
            "全部（音乐混合）": "All (Mixed Music)",
            按歌词搜歌: "Search by Lyrics",
            "声音 / 单集": "Voices & Episodes",
            热搜: "Trending",
            网易云热搜榜: "NetEase Trending Search",
            语种: "Language",
            风格: "Genre",
            主题: "Theme",
            情感: "Mood",
            场景: "Scene",
            日语: "Japanese",
            韩语: "Korean",
            粤语: "Cantonese",
            流行: "Pop",
            摇滚: "Rock",
            民谣: "Folk",
            电子: "Electronic",
            说唱: "Hip-Hop",
            轻音乐: "Easy Listening",
            爵士: "Jazz",
            古典: "Classical",
            古风: "Chinese Traditional",
            影视原声: "Soundtrack",
            游戏: "Gaming",
            怀旧: "Nostalgic",
            治愈: "Healing",
            夜晚: "Night",
            学习: "Study",
            运动: "Workout",
            驾车: "Driving",
            "私人漫游 · 默认": "Personal FM · Default",
            "根据你的听歌口味持续推荐（需配置 Cookie）": "Continuous recommendations tailored to your taste (Requires Cookie)",
            "私人漫游 · 熟悉": "Personal FM · Familiar",
            "重温你熟悉和喜欢的旋律（需配置 Cookie）": "Revisit familiar favorites (Requires Cookie)",
            "私人漫游 · 探索": "Personal FM · Explore",
            "发现新鲜小众好音乐（需配置 Cookie）": "Discover fresh tracks (Requires Cookie)",
            "场景漫游 · 运动": "Scene FM · Workout",
            "高燃节奏伴你运动（需配置 Cookie）": "Energetic beats for workouts (Requires Cookie)",
            "场景漫游 · 专注": "Scene FM · Focus",
            "沉浸工作与学习氛围（需配置 Cookie）": "Deep focus atmosphere for work and study (Requires Cookie)",
            "场景漫游 · 深夜情绪": "Scene FM · Late Night",
            "治愈深夜情绪的私藏歌单（需配置 Cookie）": "Soothing late-night mood mix (Requires Cookie)",
            心动模式: "Heart Mode",
            "以我喜欢的音乐为种子智能推荐（需配置 Cookie）": "Smart mix seeded from your liked songs (Requires Cookie)",
            跑步漫游: "Running FM",
            "按 160 BPM 步频推荐的动感节奏": "Upbeat 160 BPM tracks for running",
            私人雷达: "Private Radar",
            每日更新的个性化精选电台: "Daily updated personalized radar station",
            首歌曲: "songs",
            张专辑: "albums",
            试听: "Preview",
            未找到该专辑: "Album not found",
            无法识别的详情链接: "Unrecognized detail link",
            "请在模块设置中填写包含 MUSIC_U 的网易云音乐 Cookie 后查看个人内容": "Please set your NetEase Cloud Music Cookie (including MUSIC_U) in module settings to view personal library",
            "私人漫游需要配置网易云音乐 Cookie（含 MUSIC_U）": "Personal FM requires a NetEase Cloud Music Cookie (including MUSIC_U)",
            "未找到「我喜欢的音乐」歌单，无法开启心动模式": "Could not find your Liked Songs playlist for Heart Mode",
            "「我喜欢的音乐」为空，请先收藏几首歌曲再使用心动模式": "Your Liked Songs playlist is empty; like some songs first",
            网易云返回了无法解析的响应: "NetEase returned an unparseable response",
            网易云返回了无效数据: "NetEase returned invalid data",
            "网易云登录状态已失效或需要登录，请检查 Cookie 配置": "NetEase session expired or login required; please check your Cookie",
            "网易云登录状态已失效或 Cookie 无效，请更新包含 MUSIC_U 的 Cookie": "NetEase session expired or invalid Cookie; please update MUSIC_U",
            "网易云暂时触发风控限制，请稍后重试": "NetEase temporarily rate-limited this request; please try again later",
            "网易云请求过于频繁，请稍后重试": "Too many requests to NetEase; please try again later",
            网易云接口返回错误: "NetEase API returned an error",
            "当前歌曲暂无可用播放源，可能需要登录网易云黑胶 VIP 账号或受地区版权限制": "No playable audio stream found; VIP account or region availability may be required",
            "当前歌曲仅返回 30 秒 VIP 试听片段；请配置黑胶 VIP Cookie，或在模块设置中开启「允许播放 30 秒试听」": "Only a 30s VIP preview is available; provide a VIP Cookie or enable 30s previews in settings"
        },
        "zh-Hant": {
            网易云音乐: "網易雲音樂",
            "网易云音乐 (测试)": "網易雲音樂 (測試)",
            "网易云音乐插件，支持首页推荐、焦点轮播、精品歌单、排行榜、新歌速递、歌单分类与曲风馆、播客电台、私人与场景漫游、歌手主页、搜索、时间轴歌词、个人音乐库与高解析音频播放": "網易雲音樂插件，支援首頁推薦、焦點輪播、精品歌單、排行榜、新歌速遞、歌單分類與曲風館、播客電台、私人與場景漫遊、歌手主頁、搜尋、時間軸歌詞、個人音樂庫與高解析音訊播放",
            "网易云音乐插件，支持首页推荐、精品歌单、排行榜、新歌速递、歌单分类与曲风馆、播客电台、私人与场景漫游、歌手主页、搜索、时间轴歌词、个人音乐库与高解析音频播放": "網易雲音樂插件，支援首頁推薦、精品歌單、排行榜、新歌速遞、歌單分類與曲風館、播客電台、私人與場景漫遊、歌手主頁、搜尋、時間軸歌詞、個人音樂庫與高解析音訊播放",
            "网易云音乐 Cookie（可选）": "網易雲音樂 Cookie（選填）",
            "可选。推荐在「模块操作」里点「登录网易云音乐」扫码登录，登录后优先于这里填写的 Cookie；也支持直接粘贴 MUSIC_U 值、完整 Cookie 请求头或 Copy as cURL。不登录可直接使用公开曲库与免费歌曲，登录后解锁每日推荐、历史日推、私人漫游、个人音乐库、动态封面、听歌打卡与黑胶 VIP / 无损音质。": "選填。建議在「模組操作」裡點「登入網易雲音樂」掃碼登入，登入後優先於這裡填寫的 Cookie；也支援直接貼上 MUSIC_U 值、完整 Cookie 請求標頭或 Copy as cURL。不登入可直接使用公開曲庫與免費歌曲，登入後解鎖每日推薦、歷史日推、私人漫遊、個人音樂庫、動態封面、聽歌打卡與黑膠 VIP / 無損音質。",
            登录网易云音乐: "登入網易雲音樂",
            退出登录: "登出",
            当前没有通过扫码登录: "目前沒有透過掃碼登入",
            已退出登录: "已登出",
            "登录状态已变化，请重试": "登入狀態已變更，請重試",
            "网易云登录已过期，请在模块设置的「模块操作」里点「登录网易云音乐」重新登录": "網易雲登入已過期，請在模組設定的「模組操作」裡點「登入網易雲音樂」重新登入",
            音质偏好: "音質偏好",
            "无损与 SVIP 高解析音质需要黑胶 VIP / SVIP Cookie，FLAC 在自动模式下优先使用软件解码": "無損與 SVIP 高解析音質需要黑膠 VIP / SVIP Cookie，FLAC 在自動模式下優先使用軟體解碼",
            "标准 (128k)": "標準 (128k)",
            "较高 (192k)": "較高 (192k)",
            "极高 (320k，兼容性最佳)": "極高 (320k，相容性最佳)",
            "无损 (FLAC，需 VIP)": "無損 (FLAC，需 VIP)",
            "Hi-Res (FLAC，需 SVIP)": "Hi-Res (FLAC，需 SVIP)",
            "高清臻音 (SVIP)": "高清臻音 (SVIP)",
            "沉浸环绕声 (SVIP)": "沉浸環繞聲 (SVIP)",
            "杜比全景声 (SVIP)": "杜比全景聲 (SVIP)",
            "臻音全景声 (SVIP)": "臻音全景聲 (SVIP)",
            "超清母带 (SVIP)": "超清母帶 (SVIP)",
            "VIP 试听片段": "VIP 試聽片段",
            "遇到无完整权限的 VIP 歌曲时，是否允许播放 30 秒试听片段": "遇到無完整權限的 VIP 歌曲時，是否允許播放 30 秒試聽片段",
            "跳过试听（仅播放完整歌曲）": "略過試聽（僅播放完整歌曲）",
            "允许播放 30 秒试听": "允許播放 30 秒試聽",
            播放器偏好: "播放器偏好",
            自动: "自動",
            "系统播放器 (system)": "系統播放器 (system)",
            "软件解码 (app)": "軟體解碼 (app)",
            听歌打卡: "聽歌打卡",
            "填写 Cookie 后，播放歌曲时上报至网易云听歌记录以更新听歌排行与每日推荐": "填寫 Cookie 後，播放歌曲時上報至網易雲聽歌記錄以更新聽歌排行與每日推薦",
            关闭: "關閉",
            "开启（需配置 Cookie）": "開啟（需設定 Cookie）",
            首页推荐: "首頁推薦",
            "每日推荐、历史日推、精品歌单与新歌精选": "每日推薦、歷史日推、精品歌單與新歌精選",
            筛选: "篩選",
            全部: "全部",
            每日推荐: "每日推薦",
            历史日推: "歷史日推",
            精品歌单: "精品歌單",
            歌曲: "歌曲",
            歌单: "歌單",
            页码: "頁碼",
            焦点轮播: "焦點輪播",
            "网易云首页轮播焦点推荐，支持切换客户端来源": "網易雲首頁輪播焦點推薦，支援切換用戶端來源",
            来源端: "來源端",
            "iPad（新歌与新碟，推荐）": "iPad（新歌與新碟，推薦）",
            "PC（桌面端焦点）": "PC（桌面端焦點）",
            "iPhone（移动端歌单）": "iPhone（行動端歌單）",
            "Android（安卓端歌单）": "Android（安卓端歌單）",
            排行榜: "排行榜",
            官方榜与全球精选榜单: "官方榜與全球精選榜單",
            "官方榜、全球精选榜单与歌手榜": "官方榜、全球精選榜單與歌手榜",
            分类: "分類",
            官方榜: "官方榜",
            全球榜: "全球榜",
            歌手榜: "歌手榜",
            歌手榜地区: "歌手榜地區",
            新歌速递: "新歌速遞",
            最新上架专辑与新歌速递: "最新上架專輯與新歌速遞",
            地区: "地區",
            新专辑: "新專輯",
            新歌: "新歌",
            华语: "華語",
            欧美: "歐美",
            韩国: "韓國",
            日本: "日本",
            其他: "其他",
            歌单分类: "歌單分類",
            "按语种、风格、曲风馆与精品标签浏览": "按語種、風格、曲風館與精品標籤瀏覽",
            浏览模式: "瀏覽模式",
            曲风馆: "曲風館",
            精品歌单分类: "精品歌單分類",
            "分类 ID": "分類 ID",
            分区: "分區",
            "歌单 / 专辑": "歌單 / 專輯",
            专辑: "專輯",
            偏移量: "偏移量",
            电台与漫游: "電台與漫遊",
            "私人漫游、场景漫游、跑步漫游、心动模式与榜单电台": "私人漫遊、場景漫遊、跑步漫遊、心動模式與榜單電台",
            "电台 ID": "電台 ID",
            播客电台: "播客電台",
            "精选播客、热门电台榜与高人气节目": "精選播客、熱門電台榜與高人氣節目",
            精选播客: "精選播客",
            热门播客: "熱門播客",
            热门电台榜: "熱門電台榜",
            新晋电台榜: "新晉電台榜",
            热门节目榜: "熱門節目榜",
            歌手: "歌手",
            "热门歌手、分类筛选与歌手主页": "熱門歌手、分類篩選與歌手主頁",
            类型: "類型",
            男歌手: "男歌手",
            女歌手: "女歌手",
            乐队组合: "樂團組合",
            "歌手 ID": "歌手 ID",
            歌手分区: "歌手分區",
            资料: "資料",
            相似歌手: "相似歌手",
            我的音乐库: "我的音樂庫",
            "我喜欢的音乐、个人歌单、云盘、最近播放与收藏（需配置 Cookie）": "我喜歡的音樂、個人歌單、雲端硬碟、最近播放與收藏（需設定 Cookie）",
            我喜欢的音乐: "我喜歡的音樂",
            我的歌单: "我的歌單",
            音乐云盘: "音樂雲端硬碟",
            "最近播放 · 歌曲": "最近播放 · 歌曲",
            "最近播放 · 专辑": "最近播放 · 專輯",
            "最近播放 · 歌单": "最近播放 · 歌單",
            收藏的专辑: "收藏的專輯",
            关注的歌手: "關注的歌手",
            订阅的播客电台: "訂閱的播客電台",
            最近一周听歌排行: "最近一週聽歌排行",
            所有时间听歌排行: "所有時間聽歌排行",
            歌词: "歌詞",
            "网易云音乐时间轴歌词（双语 / 原文 / 译文 / 罗马音）": "網易雲音樂時間軸歌詞（雙語 / 原文 / 譯文 / 羅馬音）",
            "双语歌词（原文 + 译文）": "雙語歌詞（原文 + 譯文）",
            原文歌词: "原文歌詞",
            中文翻译歌词: "中文翻譯歌詞",
            罗马音歌词: "羅馬音歌詞",
            搜索: "搜尋",
            "搜索歌曲、歌词、专辑、歌手、歌单、播客电台与声音（留空展示热搜榜）": "搜尋歌曲、歌詞、專輯、歌手、歌單、播客電台與聲音（留空顯示熱搜榜）",
            "搜索歌曲、专辑、歌手、歌单与播客电台": "搜尋歌曲、專輯、歌手、歌單與播客電台",
            结果类型: "結果類型",
            "全部（音乐混合）": "全部（音樂混合）",
            按歌词搜歌: "按歌詞搜歌",
            "声音 / 单集": "聲音 / 單集",
            热搜: "熱搜",
            网易云热搜榜: "網易雲熱搜榜",
            语种: "語種",
            风格: "風格",
            主题: "主題",
            情感: "情感",
            场景: "場景",
            日语: "日語",
            韩语: "韓語",
            粤语: "粵語",
            流行: "流行",
            摇滚: "搖滾",
            民谣: "民謠",
            电子: "電子",
            说唱: "饒舌",
            轻音乐: "輕音樂",
            爵士: "爵士",
            古典: "古典",
            古风: "古風",
            影视原声: "影視原聲",
            游戏: "遊戲",
            怀旧: "懷舊",
            治愈: "治癒",
            夜晚: "夜晚",
            学习: "學習",
            运动: "運動",
            驾车: "駕車",
            "私人漫游 · 默认": "私人漫遊 · 預設",
            "根据你的听歌口味持续推荐（需配置 Cookie）": "根據你的聽歌口味持續推薦（需設定 Cookie）",
            "私人漫游 · 熟悉": "私人漫遊 · 熟悉",
            "重温你熟悉和喜欢的旋律（需配置 Cookie）": "重溫你熟悉和喜歡的旋律（需設定 Cookie）",
            "私人漫游 · 探索": "私人漫遊 · 探索",
            "发现新鲜小众好音乐（需配置 Cookie）": "發現新鮮小眾好音樂（需設定 Cookie）",
            "场景漫游 · 运动": "場景漫遊 · 運動",
            "高燃节奏伴你运动（需配置 Cookie）": "高燃節奏伴你運動（需設定 Cookie）",
            "场景漫游 · 专注": "場景漫遊 · 專注",
            "沉浸工作与学习氛围（需配置 Cookie）": "沉浸工作與學習氛圍（需設定 Cookie）",
            "场景漫游 · 深夜情绪": "場景漫遊 · 深夜情緒",
            "治愈深夜情绪的私藏歌单（需配置 Cookie）": "治癒深夜情緒的私藏歌單（需設定 Cookie）",
            心动模式: "心動模式",
            "以我喜欢的音乐为种子智能推荐（需配置 Cookie）": "以我喜歡的音樂為種子智慧推薦（需設定 Cookie）",
            跑步漫游: "跑步漫遊",
            "按 160 BPM 步频推荐的动感节奏": "按 160 BPM 步頻推薦的動感節奏",
            私人雷达: "私人雷達",
            每日更新的个性化精选电台: "每日更新的個人化精選電台",
            首歌曲: "首歌曲",
            张专辑: "張專輯",
            试听: "試聽",
            未找到该专辑: "找不到該專輯",
            无法识别的详情链接: "無法識別的詳情連結",
            "请在模块设置中填写包含 MUSIC_U 的网易云音乐 Cookie 后查看个人内容": "請在模組設定中填寫包含 MUSIC_U 的網易雲音樂 Cookie 後檢視個人內容",
            "私人漫游需要配置网易云音乐 Cookie（含 MUSIC_U）": "私人漫遊需要設定網易雲音樂 Cookie（含 MUSIC_U）",
            "未找到「我喜欢的音乐」歌单，无法开启心动模式": "找不到「我喜歡的音樂」歌單，無法開啟心動模式",
            "「我喜欢的音乐」为空，请先收藏几首歌曲再使用心动模式": "「我喜歡的音樂」為空，請先收藏幾首歌曲再使用心動模式",
            网易云返回了无法解析的响应: "網易雲回傳了無法解析的回應",
            网易云返回了无效数据: "網易雲回傳了無效資料",
            "网易云登录状态已失效或需要登录，请检查 Cookie 配置": "網易雲登入狀態已失效或需要登入，請檢查 Cookie 設定",
            "网易云登录状态已失效或 Cookie 无效，请更新包含 MUSIC_U 的 Cookie": "網易雲登入狀態已失效或 Cookie 無效，請更新包含 MUSIC_U 的 Cookie",
            "网易云暂时触发风控限制，请稍后重试": "網易雲暫時觸發風控限制，請稍後重試",
            "网易云请求过于频繁，请稍后重试": "網易雲請求過於頻繁，請稍後重試",
            网易云接口返回错误: "網易雲介面回傳錯誤",
            "当前歌曲暂无可用播放源，可能需要登录网易云黑胶 VIP 账号或受地区版权限制": "目前歌曲暫無可用播放來源，可能需要登入網易雲黑膠 VIP 帳號或受地區版權限制",
            "当前歌曲仅返回 30 秒 VIP 试听片段；请配置黑胶 VIP Cookie，或在模块设置中开启「允许播放 30 秒试听」": "目前歌曲僅回傳 30 秒 VIP 試聽片段；請設定黑膠 VIP Cookie，或在模組設定中開啟「允許播放 30 秒試聽」"
        }
    },
    globalParams: [
        {
            name: "cookie",
            title: "网易云音乐 Cookie（可选）",
            description: "可选。推荐在「模块操作」里点「登录网易云音乐」扫码登录，登录后优先于这里填写的 Cookie；也支持直接粘贴 MUSIC_U 值、完整 Cookie 请求头或 Copy as cURL。不登录可直接使用公开曲库与免费歌曲，登录后解锁每日推荐、历史日推、私人漫游、个人音乐库、动态封面、听歌打卡与黑胶 VIP / 无损音质。",
            type: "input",
            value: ""
        },
        {
            name: "quality",
            title: "音质偏好",
            description: "无损与 SVIP 高解析音质需要黑胶 VIP / SVIP Cookie，FLAC 在自动模式下优先使用软件解码",
            type: "enumeration",
            value: "exhigh",
            enumOptions: [
                {
                    title: "标准 (128k)",
                    value: "standard"
                },
                {
                    title: "较高 (192k)",
                    value: "higher"
                },
                {
                    title: "极高 (320k，兼容性最佳)",
                    value: "exhigh"
                },
                {
                    title: "无损 (FLAC，需 VIP)",
                    value: "lossless"
                },
                {
                    title: "Hi-Res (FLAC，需 SVIP)",
                    value: "hires"
                },
                {
                    title: "高清臻音 (SVIP)",
                    value: "jyeffect"
                },
                {
                    title: "沉浸环绕声 (SVIP)",
                    value: "sky"
                },
                {
                    title: "杜比全景声 (SVIP)",
                    value: "dolby"
                },
                {
                    title: "臻音全景声 (SVIP)",
                    value: "vivid"
                },
                {
                    title: "超清母带 (SVIP)",
                    value: "jymaster"
                }
            ]
        },
        {
            name: "allowTrial",
            title: "VIP 试听片段",
            description: "遇到无完整权限的 VIP 歌曲时，是否允许播放 30 秒试听片段",
            type: "enumeration",
            value: "false",
            enumOptions: [
                {
                    title: "跳过试听（仅播放完整歌曲）",
                    value: "false"
                },
                {
                    title: "允许播放 30 秒试听",
                    value: "true"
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
            title: "听歌打卡",
            description: "填写 Cookie 后，播放歌曲时上报至网易云听歌记录以更新听歌排行与每日推荐",
            type: "enumeration",
            value: "false",
            enumOptions: [
                {
                    title: "关闭",
                    value: "false"
                },
                {
                    title: "开启（需配置 Cookie）",
                    value: "true"
                }
            ]
        }
    ],
    globalActions: [
        {
            id: "login",
            title: "登录网易云音乐",
            functionName: "loginNetease"
        },
        {
            id: "logout",
            title: "退出登录",
            functionName: "logoutNetease"
        }
    ],
    modules: [
        {
            id: "home",
            title: "首页推荐",
            subtitle: "每日推荐、历史日推、精品歌单与新歌精选",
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
                            title: "每日推荐",
                            value: "daily"
                        },
                        {
                            title: "历史日推",
                            value: "history_daily"
                        },
                        {
                            title: "精品歌单",
                            value: "highquality"
                        },
                        {
                            title: "歌曲",
                            value: "songs"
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
            id: "banners",
            title: "焦点轮播",
            subtitle: "网易云首页轮播焦点推荐，支持切换客户端来源",
            type: "video",
            functionName: "loadBanners",
            cacheDuration: 600,
            params: [
                {
                    name: "clientType",
                    title: "来源端",
                    type: "enumeration",
                    value: "ipad",
                    enumOptions: [
                        {
                            title: "iPad（新歌与新碟，推荐）",
                            value: "ipad"
                        },
                        {
                            title: "PC（桌面端焦点）",
                            value: "pc"
                        },
                        {
                            title: "iPhone（移动端歌单）",
                            value: "iphone"
                        },
                        {
                            title: "Android（安卓端歌单）",
                            value: "android"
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
            subtitle: "官方榜、全球精选榜单与歌手榜",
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
                            title: "官方榜",
                            value: "official"
                        },
                        {
                            title: "全球榜",
                            value: "global"
                        },
                        {
                            title: "歌手榜",
                            value: "artists"
                        }
                    ]
                },
                {
                    name: "artistArea",
                    title: "歌手榜地区",
                    type: "enumeration",
                    value: "ZH",
                    belongTo: {
                        paramName: "category",
                        value: [
                            "artists"
                        ]
                    },
                    enumOptions: [
                        {
                            title: "华语",
                            value: "ZH"
                        },
                        {
                            title: "欧美",
                            value: "EA"
                        },
                        {
                            title: "韩国",
                            value: "KR"
                        },
                        {
                            title: "日本",
                            value: "JP"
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
            title: "新歌速递",
            subtitle: "最新上架专辑与新歌速递",
            type: "video",
            functionName: "loadNewReleases",
            cacheDuration: 3600,
            params: [
                {
                    name: "category",
                    title: "分类",
                    type: "enumeration",
                    value: "albums",
                    enumOptions: [
                        {
                            title: "新专辑",
                            value: "albums"
                        },
                        {
                            title: "新歌",
                            value: "songs"
                        }
                    ]
                },
                {
                    name: "area",
                    title: "地区",
                    type: "enumeration",
                    value: "ALL",
                    enumOptions: [
                        {
                            title: "全部",
                            value: "ALL"
                        },
                        {
                            title: "华语",
                            value: "ZH"
                        },
                        {
                            title: "欧美",
                            value: "EA"
                        },
                        {
                            title: "韩国",
                            value: "KR"
                        },
                        {
                            title: "日本",
                            value: "JP"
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
            title: "歌单分类",
            subtitle: "按语种、风格、曲风馆与精品标签浏览",
            type: "video",
            functionName: "loadGenres",
            cacheDuration: 3600,
            params: [
                {
                    name: "source",
                    title: "浏览模式",
                    type: "enumeration",
                    value: "all",
                    enumOptions: [
                        {
                            title: "歌单分类",
                            value: "all"
                        },
                        {
                            title: "曲风馆",
                            value: "styles"
                        },
                        {
                            title: "精品歌单分类",
                            value: "highquality"
                        }
                    ]
                },
                {
                    name: "genreId",
                    title: "分类 ID",
                    type: "input"
                },
                {
                    name: "section",
                    title: "分区",
                    type: "enumeration",
                    enumOptions: [
                        {
                            title: "歌单 / 专辑",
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
            title: "电台与漫游",
            subtitle: "私人漫游、场景漫游、跑步漫游、心动模式与榜单电台",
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
            id: "podcasts",
            title: "播客电台",
            subtitle: "精选播客、热门电台榜与高人气节目",
            type: "video",
            functionName: "loadPodcasts",
            cacheDuration: 1800,
            params: [
                {
                    name: "category",
                    title: "分类",
                    type: "enumeration",
                    value: "recommend",
                    enumOptions: [
                        {
                            title: "精选播客",
                            value: "recommend"
                        },
                        {
                            title: "热门播客",
                            value: "hot"
                        },
                        {
                            title: "热门电台榜",
                            value: "toplist_hot"
                        },
                        {
                            title: "新晋电台榜",
                            value: "toplist_new"
                        },
                        {
                            title: "热门节目榜",
                            value: "programs"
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
            id: "musicArtists",
            title: "歌手",
            subtitle: "热门歌手、分类筛选与歌手主页",
            type: "person",
            functionName: "loadArtists",
            cacheDuration: 3600,
            params: [
                {
                    name: "area",
                    title: "地区",
                    type: "enumeration",
                    value: "ALL",
                    enumOptions: [
                        {
                            title: "全部",
                            value: "ALL"
                        },
                        {
                            title: "华语",
                            value: "ZH"
                        },
                        {
                            title: "欧美",
                            value: "EA"
                        },
                        {
                            title: "日本",
                            value: "JP"
                        },
                        {
                            title: "韩国",
                            value: "KR"
                        },
                        {
                            title: "其他",
                            value: "OTHER"
                        }
                    ]
                },
                {
                    name: "artistType",
                    title: "类型",
                    type: "enumeration",
                    value: "ALL",
                    enumOptions: [
                        {
                            title: "全部",
                            value: "ALL"
                        },
                        {
                            title: "男歌手",
                            value: "MALE"
                        },
                        {
                            title: "女歌手",
                            value: "FEMALE"
                        },
                        {
                            title: "乐队组合",
                            value: "BAND"
                        }
                    ]
                },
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
            subtitle: "我喜欢的音乐、个人歌单、云盘、最近播放与收藏（需配置 Cookie）",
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
                            title: "音乐云盘",
                            value: "cloud"
                        },
                        {
                            title: "最近播放 · 歌曲",
                            value: "recent_songs"
                        },
                        {
                            title: "最近播放 · 专辑",
                            value: "recent_albums"
                        },
                        {
                            title: "最近播放 · 歌单",
                            value: "recent_playlists"
                        },
                        {
                            title: "收藏的专辑",
                            value: "sub_albums"
                        },
                        {
                            title: "关注的歌手",
                            value: "sub_artists"
                        },
                        {
                            title: "订阅的播客电台",
                            value: "sub_podcasts"
                        },
                        {
                            title: "最近一周听歌排行",
                            value: "recent_week"
                        },
                        {
                            title: "所有时间听歌排行",
                            value: "recent_all"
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
            subtitle: "网易云音乐时间轴歌词（双语 / 原文 / 译文 / 罗马音）",
            type: "subtitle",
            functionName: "loadSubtitle",
            cacheDuration: 3600
        }
    ],
    search: {
        id: "search",
        title: "搜索",
        subtitle: "搜索歌曲、歌词、专辑、歌手、歌单、播客电台与声音（留空展示热搜榜）",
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
                        title: "按歌词搜歌",
                        value: "lyrics"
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
                    },
                    {
                        title: "播客电台",
                        value: "dj"
                    },
                    {
                        title: "声音 / 单集",
                        value: "voices"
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
}, loginNetease = ()=>tj(function*() {
        yield Widget.openWebView({
            url: "https://rex-auth.baran.wang/netease",
            title: Widget.i18n("登录网易云音乐")
        });
    })(), logoutNetease = ()=>tj(function*() {
        return eD() ? (eN(eC), eN(eT), eL(e_()), {
            message: Widget.i18n("已退出登录"),
            refresh: !0
        }) : {
            message: Widget.i18n("当前没有通过扫码登录")
        };
    })(), loadHome = (e)=>tj(function*() {
        return to(e);
    })(), loadBanners = (e)=>tj(function*() {
        return ts(e);
    })(), loadCharts = (e)=>tj(function*() {
        return tu(e);
    })(), loadNewReleases = (e)=>tj(function*() {
        return td(e);
    })(), loadGenres = (e)=>tj(function*() {
        return tc(e);
    })(), loadRadios = (e)=>tj(function*() {
        return tp(e);
    })(), loadPodcasts = (e)=>tj(function*() {
        return tf(e);
    })(), loadArtists = (e)=>tj(function*() {
        return tm(e);
    })(), loadLibrary = (e)=>tj(function*() {
        return ty(e);
    })(), loadSubtitle = (e)=>tj(function*() {
        return tv(e);
    })(), search = (e)=>tj(function*() {
        return tg(e);
    })(), loadDetail = (t)=>tj(function*() {
        return tl(function*() {
            let r = O(t);
            if (!r) throw Error(`${Widget.i18n("无法识别的详情链接")}: ${t}`);
            return e3(void 0, (t)=>{
                var l, a, n, o, d;
                return "song" === r.kind ? (l = r.id, tl(function*() {
                    var r, a, n;
                    let o, d = (o = eO(eP)) && "object" == typeof o && null != (n = o[l]) ? n : null, c = t.reportHistory && R(t.cookie).hasMusicU, p = c && !!d, [f, m, y, g] = yield Promise.all([
                        eq(function*() {
                            var r, a, n;
                            eR(t);
                            let o = function(e, t, i, r = Date.now()) {
                                let l = eO(ek);
                                if (!l || "object" != typeof l) return null;
                                let a = l[`${e}:${t}:${i ? "1" : "0"}`];
                                return !a || "string" != typeof a.url || "number" != typeof a.cachedAt || r - a.cachedAt > 900000 ? null : a;
                            }(l, t.quality, t.allowTrial);
                            if (o) return {
                                url: o.url,
                                format: o.format,
                                level: o.level,
                                bitrate: o.bitrate,
                                isTrial: o.isTrial,
                                headers: {
                                    "User-Agent": i,
                                    Referer: `${e}/`
                                }
                            };
                            let d = "vivid" === t.quality ? "mp3" : u(t.quality) ? "flac" : "mp3", c = "vivid" === t.quality ? "android" : "pc", p = {
                                ids: `[${l}]`,
                                level: t.quality,
                                encodeType: d
                            };
                            "sky" === t.quality && (p.immerseType = "c51");
                            let f = [];
                            try {
                                let e = yield eY(()=>e2("/api/song/enhance/player/url/v1", p, t, {
                                        clientProfile: c
                                    }), 3);
                                f = Array.isArray(e.data) ? e.data : [];
                            } catch (i) {
                                if (!eQ(i)) throw i;
                                let e = yield eY(()=>e2("/api/song/enhance/player/url", {
                                        ids: `[${l}]`,
                                        br: s[t.quality] || 320000
                                    }, t), 2);
                                f = Array.isArray(e.data) ? e.data : [];
                            }
                            let m = null != (n = (a = f).find((e)=>String(e.id) === l)) ? n : a[0], y = j(null != (r = null == m ? void 0 : m.url) ? r : void 0), g = (null == m ? void 0 : m.freeTrialInfo) !== null && (null == m ? void 0 : m.freeTrialInfo) !== void 0;
                            if (!m || !y || void 0 !== m.code && 200 !== m.code) throw Error(Widget.i18n("当前歌曲暂无可用播放源，可能需要登录网易云黑胶 VIP 账号或受地区版权限制"));
                            if (g && !t.allowTrial) throw Error(Widget.i18n("当前歌曲仅返回 30 秒 VIP 试听片段；请配置黑胶 VIP Cookie，或在模块设置中开启「允许播放 30 秒试听」"));
                            let v = (m.type || (m.level && u(m.level) ? "flac" : "mp3")).toLowerCase(), h = eG.has(v) ? v : "mp3", b = "string" == typeof m.level && m.level ? m.level : t.quality, A = "number" == typeof m.br && Number.isFinite(m.br) ? m.br : 0;
                            return !function(e, t, i, r = Date.now()) {
                                eR(e);
                                let l = eO(ek), a = l && "object" == typeof l ? ey({}, l) : {}, n = `${t}:${e.quality}:${e.allowTrial ? "1" : "0"}`;
                                delete a[n], a[n] = eg(ey({}, i), {
                                    cachedAt: r
                                });
                                let o = Object.keys(a);
                                if (o.length > 50) for (let e of o.slice(0, o.length - 50))delete a[e];
                                ej(ek, a);
                            }(t, l, {
                                url: y,
                                format: h,
                                level: b,
                                bitrate: A,
                                isTrial: g
                            }), {
                                url: y,
                                format: h,
                                level: b,
                                bitrate: A,
                                isTrial: g,
                                headers: {
                                    "User-Agent": i,
                                    Referer: `${e}/`
                                }
                            };
                        })(),
                        d ? Promise.resolve(null) : e5([
                            l
                        ], t).then((e)=>{
                            var t;
                            return null != (t = e[0]) ? t : null;
                        }).catch(()=>null),
                        tl(function*() {
                            try {
                                let e = yield e2("/api/v1/discovery/simiSong", {
                                    songid: l,
                                    limit: 10,
                                    offset: 0
                                }, t, {
                                    timeout: 6
                                }), i = (Array.isArray(e.songs) ? e.songs : []).map(ei).filter((e)=>null !== e && e.id !== l), r = em(i.map(es));
                                return tP(t, i, r), r;
                            } catch (e) {
                                return [];
                            }
                        })(),
                        eq(function*() {
                            var e;
                            if (R(t.cookie).hasMusicU) return j(null == (e = (yield e2("/api/songplay/dynamic-cover", {
                                songId: l
                            }, t, {
                                timeout: 6
                            })).data) ? void 0 : e.videoPlayUrl);
                        })().catch(()=>void 0),
                        p ? e4(l, null == d ? void 0 : d.albumId, (null == d ? void 0 : d.duration) || 180, t).catch(()=>void 0) : Promise.resolve()
                    ]);
                    if (!d && m) {
                        let e = es(m);
                        tP(t, [
                            m
                        ], [
                            e
                        ]), d = {
                            id: l,
                            title: e.title,
                            subtitle: e.subtitle,
                            posterPath: e.posterPath,
                            coverUrl: e.coverUrl,
                            duration: e.duration,
                            durationText: e.durationText,
                            peoples: e.peoples,
                            mvId: m.mvId,
                            albumId: null == (a = m.album) ? void 0 : a.id
                        };
                    }
                    let v = (null == d ? void 0 : d.mvId) || (null == m ? void 0 : m.mvId) || 0, h = (null == d ? void 0 : d.duration) || 0, [b] = yield Promise.all([
                        v > 0 ? eq(function*() {
                            var e;
                            if (Number.isFinite(v) && !(v <= 0)) return j(null == (e = (yield e2("/api/song/enhance/play/mv/url", {
                                id: Math.floor(v),
                                r: 1080
                            }, t, {
                                timeout: 6
                            })).data) ? void 0 : e.url);
                        })().catch(()=>void 0) : Promise.resolve(void 0),
                        c && !p ? e4(l, null == d ? void 0 : d.albumId, h || 180, t).catch(()=>void 0) : Promise.resolve()
                    ]), A = h > 0 ? Q(h) : null == d ? void 0 : d.durationText, k = (null == d ? void 0 : d.posterPath) || (null == d ? void 0 : d.coverUrl), P = function(e, t) {
                        if ("system" === e || "app" === e) return e;
                        let i = t.toLowerCase();
                        if ("flac" === i || "alac" === i) return "app";
                    }(t.playerType, f.format), I = [
                        (null == d ? void 0 : d.subtitle) || "",
                        f.isTrial ? Widget.i18n("试听") : ""
                    ].filter(Boolean);
                    return ta(tn(ta({
                        id: l,
                        type: "url",
                        mediaType: "song",
                        link: S(l),
                        title: (null == d ? void 0 : d.title) || l
                    }, I.length ? {
                        subtitle: I.join(" · ")
                    } : {}, k ? {
                        posterPath: k,
                        coverUrl: k
                    } : {}, h > 0 ? ta({
                        duration: h
                    }, A ? {
                        durationText: A
                    } : {}) : {}, (null == d || null == (r = d.peoples) ? void 0 : r.length) ? {
                        peoples: d.peoples
                    } : {}, g ? {
                        albumMotionArtwork: g
                    } : {}, b ? {
                        trailers: [
                            tn(ta({}, k ? {
                                coverUrl: k
                            } : {}), {
                                videoUrl: b
                            })
                        ]
                    } : {}, y.length ? {
                        relatedItems: y
                    } : {}), {
                        videoUrl: f.url,
                        customHeaders: f.headers
                    }), P ? {
                        playerType: P
                    } : {});
                })()) : "album" === r.kind ? (a = r.id, tl(function*() {
                    let e = yield e1(`/api/v1/album/${a}`, {}, t), i = ee(e.album);
                    if (!i) throw Error(Widget.i18n("未找到该专辑"));
                    let r = (Array.isArray(e.songs) ? e.songs : []).map(ei).filter((e)=>null !== e).map((e)=>tn(ta({}, e), {
                            artists: e.artists.length ? e.artists : i.artists,
                            album: {
                                id: i.id,
                                name: i.name,
                                imageUrl: i.imageUrl
                            },
                            imageUrl: e.imageUrl || i.imageUrl
                        })), l = r.map(es);
                    tP(t, r, l);
                    let n = i.artists.map((e)=>e.name).filter(Boolean).join(" / "), o = eo(i.artists), s = N(i.imageUrl), u = [
                        [
                            i.subType || "",
                            i.company || ""
                        ].filter(Boolean).join(" · "),
                        i.description || ""
                    ].filter(Boolean).join("\n") || void 0;
                    return tn(ta({
                        id: i.id,
                        type: "url",
                        mediaType: "album",
                        link: `ncm:album:${i.id}`,
                        title: i.name
                    }, n ? {
                        subtitle: n
                    } : {}, s ? {
                        posterPath: s,
                        coverUrl: s
                    } : {}, i.released ? {
                        releaseDate: i.released
                    } : {}, u ? {
                        description: u
                    } : {}, o ? {
                        peoples: o
                    } : {}), {
                        tracks: l
                    });
                })()) : "dj" === r.kind ? (n = r.id, tl(function*() {
                    let { radio: e, programs: i } = yield tI(n, t, 100), r = i.map(ep);
                    ex(t, r);
                    let l = [
                        e.host || "",
                        e.category || ""
                    ].filter(Boolean).join(" · ") || void 0;
                    return tn(ta({
                        id: `dj:${e.id}`,
                        type: "url",
                        mediaType: "playlist",
                        link: C(e.id),
                        title: e.name
                    }, l ? {
                        subtitle: l
                    } : {}, e.imageUrl ? {
                        posterPath: e.imageUrl,
                        coverUrl: e.imageUrl
                    } : {}, e.description ? {
                        description: e.description
                    } : {}), {
                        tracks: r
                    });
                })()) : "hot" === r.kind ? (o = r.keyword, tl(function*() {
                    var e, i, r;
                    let l = yield e1("/api/cloudsearch/pc", {
                        s: o,
                        type: m.songs,
                        limit: 30,
                        offset: 0,
                        total: !0
                    }, t, {
                        method: "POST"
                    }), a = (Array.isArray(null == (e = l.result) ? void 0 : e.songs) ? l.result.songs : []).map(ei).filter((e)=>null !== e), n = em(a.map(es));
                    tP(t, a, n);
                    let s = (null == (i = n[0]) ? void 0 : i.posterPath) || (null == (r = n[0]) ? void 0 : r.coverUrl);
                    return tn(ta({
                        id: `hot:${o}`,
                        type: "url",
                        mediaType: "playlist",
                        link: U(o),
                        title: o,
                        subtitle: Widget.i18n("网易云热搜榜")
                    }, s ? {
                        posterPath: s,
                        coverUrl: s
                    } : {}), {
                        tracks: n
                    });
                })()) : (d = r.id, tl(function*() {
                    let [{ playlist: e, tracks: i }, r] = yield Promise.all([
                        tS(d, t, 300),
                        tl(function*() {
                            try {
                                var e;
                                let i = yield e2("/api/playlist/detail/rcmd/get", {
                                    scene: "playlist_head",
                                    playlistId: d,
                                    newStyle: "true"
                                }, t, {
                                    timeout: 6
                                }), r = (Array.isArray(null == (e = i.data) ? void 0 : e.recPlaylist) ? i.data.recPlaylist : []).map((e)=>et(null == e ? void 0 : e.playlist)).filter((e)=>null !== e && e.id !== d);
                                return em(r.map(ed));
                            } catch (e) {
                                return [];
                            }
                        })()
                    ]), l = i.map(es);
                    tP(t, i, l);
                    let a = en(e.tags);
                    return tn(ta({
                        id: e.id,
                        type: "url",
                        mediaType: "playlist",
                        link: I(e.id),
                        title: e.name
                    }, e.owner ? {
                        subtitle: e.owner
                    } : {}, e.imageUrl ? {
                        posterPath: e.imageUrl,
                        coverUrl: e.imageUrl
                    } : {}, e.description ? {
                        description: e.description
                    } : {}, a ? {
                        genreItems: a
                    } : {}, r.length ? {
                        relatedItems: r
                    } : {}), {
                        tracks: l
                    });
                })());
            });
        })();
    })();
