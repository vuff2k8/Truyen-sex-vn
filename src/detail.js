load('config.js');

function extractDescription(doc) {
    var paragraphs = doc.select("#content p");
    var snippets = [];
    var totalChars = 0;

    for (var i = 0; i < paragraphs.size(); i++) {
        var text = paragraphs.get(i).text().replace(/[\s\u00a0]+/g, " ").trim();
        if (!text) continue;

        if (/^(chương|phần|hồi|tập)\s*\d+(\s*[:.\-—].{0,30})?$/i.test(text)) {
            continue;
        }
        if (/(telegram|t\.me\/|mua ib tele|truyện đã full)/i.test(text)) {
            continue;
        }

        snippets.push(text);
        totalChars += text.length;
        if (totalChars >= 280 || snippets.length >= 3) {
            break;
        }
    }

    if (snippets.length === 0) {
        return "Truyện cập nhật tại " + BASE_URL;
    }

    var joined = snippets.join("\n\n");
    if (joined.length > 300) {
        joined = joined.slice(0, 297).trim() + "...";
    }
    return joined;
}

function execute(url) {
    var targetUrl = normalizeUrl(url);
    var response = httpGet(targetUrl);
    if (!response || !response.ok) {
        return Response.error("Không tải được chi tiết truyện");
    }

    var doc = response.html();
    if (!isValidStoryDoc(doc)) {
        return Response.error("Truyện không tồn tại hoặc đường dẫn không hợp lệ");
    }

    var phdrEls = doc.select(".phdr");
    var fullTitle = phdrEls.size() > 0 ? phdrEls.text().trim() : doc.select("h1, title").text().trim();
    var title = fullTitle.replace(/.*»\s*/, "").replace(/-\s*Phần.*/i, "").trim();
    if (!title) title = "Truyện Sex VN";

    return Response.success({
        name: title,
        cover: makeAvatarCover(title),
        author: "Sưu tầm",
        description: extractDescription(doc),
        detail: "Cập nhật từ " + BASE_URL.replace(/^https?:\/\//i, ""),
        host: BASE_URL,
        ongoing: true
    });
}