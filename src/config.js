var BASE_URL = "https://www.truyensexvn.com";

try {
    if (typeof DOMAIN !== "undefined" && DOMAIN) {
        var customDomain = String(DOMAIN).trim().replace(/\/+$/, "");
        if (/^https?:\/\//i.test(customDomain)) {
            BASE_URL = customDomain;
        }
    }
} catch (e) { }

function getProxyBase() {
    try {
        if (typeof PROXY_URL !== "undefined" && PROXY_URL) {
            var p = String(PROXY_URL).trim().replace(/[)\s]+$/, "");
            if (/^https?:\/\//i.test(p)) {
                return p;
            }
        }
    } catch (e) { }
    return "";
}

function buildProxyUrl(proxyBase, targetUrl) {
    if (!proxyBase) return "";
    var cleanBase = proxyBase.trim().replace(/[)\s]+$/, "");
    if (
        cleanBase.indexOf("?url=") !== -1 ||
        cleanBase.indexOf("&url=") !== -1 ||
        cleanBase.charAt(cleanBase.length - 1) === "="
    ) {
        return cleanBase + encodeURIComponent(targetUrl);
    }
    return cleanBase.replace(/\/+$/, "") + "/?url=" + encodeURIComponent(targetUrl);
}

function normalizeUrl(url) {
    if (!url) return "";
    var u = String(url).trim();
    if (!u) return "";

    if (u.indexOf("//") === 0) {
        u = "https:" + u;
    }

    if (/^https?:\/\//i.test(u)) {
        u = u.replace(/^https?:\/\/[^\/]+/i, BASE_URL);
    } else if (/^(www\.)?truyensexvn\.com(\/|$)/i.test(u)) {
        u = u.replace(/^(www\.)?truyensexvn\.com/i, BASE_URL);
    } else if (u.charAt(0) === "/") {
        u = BASE_URL + u;
    } else {
        u = BASE_URL + "/" + u;
    }

    if (u.length > BASE_URL.length + 1 && u.charAt(u.length - 1) === "/") {
        u = u.slice(0, -1);
    }
    if (u === BASE_URL) {
        u = BASE_URL + "/";
    }
    return u;
}

function httpGet(url) {
    var targetUrl = normalizeUrl(url);
    if (!targetUrl) return null;

    var headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Referer": BASE_URL + "/"
    };

    var proxyBase = getProxyBase();

    // 1. NẾU CÓ CẤU HÌNH PROXY -> ƯU TIÊN CHẠY QUA PROXY NGAY LẬP TỨC
    // (Vì mạng VN luôn chặn domain này, không bắt người dùng phải chờ timeout trực tiếp)
    if (proxyBase) {
        try {
            var proxyUrl = buildProxyUrl(proxyBase, targetUrl);
            var proxyRes = fetch(proxyUrl, { headers: headers, timeout: 8000 });
            if (proxyRes && proxyRes.ok && proxyRes.status >= 200 && proxyRes.status < 300) {
                return proxyRes;
            }
        } catch (e) { }
    }

    // 2. Tải trực tiếp (chỉ chờ tối đa 2.5 giây để tránh bị treo app khi bị chặn)
    try {
        var res = fetch(targetUrl, { headers: headers, timeout: 2500 });
        if (res && res.ok && res.status >= 200 && res.status < 300) {
            return res;
        }
    } catch (e) { }

    // 3. Fallback dự phòng: Nếu chưa cấu hình proxy mà mạng chặn, tự động mượn worker dự phòng
    if (!proxyBase) {
        try {
            var fallbackUrl = "https://vbook-proxy.ktluu729.workers.dev/?url=" + encodeURIComponent(targetUrl);
            var fbRes = fetch(fallbackUrl, { headers: headers, timeout: 8000 });
            if (fbRes && fbRes.ok && fbRes.status >= 200 && fbRes.status < 300) {
                return fbRes;
            }
        } catch (e) { }
    }

    return null;
}

function isValidStoryDoc(doc) {
    if (!doc) return false;

    var canonical = doc.select("link[rel='canonical']").attr("href");
    if (canonical && canonical.indexOf("/truyen-sex/") === -1) {
        return false;
    }

    var phdrText = doc.select(".phdr").text().trim();
    if (phdrText.toLowerCase().indexOf("mới cập nhật") !== -1 && doc.select(".noibat").size() > 0) {
        return false;
    }

    var contentEls = doc.select("#content");
    if (contentEls.size() === 0) {
        contentEls = doc.select(".entry-content, article");
    }
    if (contentEls.size() === 0) return false;

    var phdrLen = doc.select("#content .phdr").text().trim().length;
    var totalLen = contentEls.text().replace(/[\s\u00a0]+/g, " ").trim().length;
    if (totalLen - phdrLen < 20 && doc.select("#content p").size() === 0) {
        return false;
    }

    return true;
}

function makeAvatarCover(title) {
    var label = title ? String(title).trim() : "TS";
    return "https://ui-avatars.com/api/?background=random&color=fff&size=512&length=2&bold=true&name=" + encodeURIComponent(label);
}