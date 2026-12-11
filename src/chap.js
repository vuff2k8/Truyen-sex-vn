load('config.js');

function extractChapterTitle(doc) {
    var currentPart = doc.select(".bai-viet-box span.post-page-numbers, .bai-viet-box .current");
    if (currentPart.size() > 0) {
        var partText = currentPart.text().trim();
        if (partText) return partText;
    }

    var phdrEls = doc.select(".phdr");
    if (phdrEls.size() > 0) {
        var phdr = phdrEls.text().replace(/.*»\s*/, "").trim();
        var m = phdr.match(/(Phần\s*\d+.*)$/i);
        if (m && m[1]) return m[1].trim();
        if (phdr) return phdr;
    }
    return "";
}

function execute(url) {
    var targetUrl = normalizeUrl(url);
    var response = httpGet(targetUrl);
    if (!response || !response.ok) {
        return Response.error("Không tải được nội dung truyện");
    }

    var doc = response.html();
    if (!isValidStoryDoc(doc)) {
        return Response.error("Nội dung chương không tồn tại hoặc đã bị xóa");
    }

    var chapTitle = extractChapterTitle(doc);

    var contentEls = doc.select("#content");
    if (contentEls.size() === 0) {
        contentEls = doc.select(".entry-content, article");
    }
    if (contentEls.size() === 0) {
        return Response.error("Không tìm thấy khối nội dung truyện");
    }

    var contentEl = contentEls.get(0);

    // 1. Xóa toàn bộ rác, quảng cáo, nút điều hướng, script, iframe
    contentEl.select(".phdr, .bai-viet-box, script, style, iframe, form, button, input, noscript, object, embed").remove();
    contentEl.select("div[style*='text-align: center']").remove();
    contentEl.select("a[href*='t.me'], a[href*='telegram.me'], a[href*='facebook'], a[href*='alaphoid']").remove();

    // 2. Quét sạch QC Telegram và các dòng bán truyện
    var paragraphs = contentEl.select("p");
    for (var i = 0; i < paragraphs.size(); i++) {
        var p = paragraphs.get(i);
        var rawText = p.text().replace(/[\s\u00a0]+/g, " ").trim();

        // Đoạn hoàn toàn rỗng và không có ảnh -> xóa
        if (!rawText && p.select("img").size() === 0) {
            p.remove();
            continue;
        }

        var lower = rawText.toLowerCase();
        var hasTeleHandle = /@[a-z0-9_]{4,}/i.test(rawText) &&
            /(tele|telegram|ib|liên hệ|full|mua|bán|đọc trước|shop|bot|vip|nhóm|group)/i.test(lower);

        var isAdText =
            lower.indexOf("mua ib tele") !== -1 ||
            lower.indexOf("ghé shop tele") !== -1 ||
            lower.indexOf("bộ giải trí chỉ") !== -1 ||
            lower.indexOf("liên hệ telegram") !== -1 ||
            (lower.indexOf("truyện đã full") !== -1 && lower.indexOf("tele") !== -1) ||
            lower.indexOf("t.me/") !== -1 ||
            lower.indexOf("telegram.me/") !== -1;

        if (hasTeleHandle || isAdText) {
            p.remove();
        }
    }

    var remainingText = contentEl.text().replace(/[\s\u00a0]+/g, "").trim();
    if (!remainingText) {
        return Response.error("Nội dung chương rỗng hoặc truyện không tồn tại");
    }

    // 3. Chuẩn hóa khoảng trống và thẻ br
    var cleanHtml = contentEl.html()
        .replace(/<p>(\s|&nbsp;|\u00a0)*<\/p>/gi, "")
        .replace(/(<br\s*\/?>\s*){2,}/gi, "<br>")
        .trim();

    if (!cleanHtml || cleanHtml === "<br>") {
        return Response.error("Nội dung chương rỗng");
    }

    return chapTitle ? Response.success(cleanHtml, chapTitle) : Response.success(cleanHtml);
}