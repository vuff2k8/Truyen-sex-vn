load('config.js');

function execute(url) {
    var targetUrl = normalizeUrl(url);
    var response = httpGet(targetUrl);
    if (!response || !response.ok) {
        return Response.error("Không tải được danh sách chương");
    }

    var doc = response.html();
    if (!isValidStoryDoc(doc)) {
        return Response.error("Truyện không tồn tại hoặc đã bị xóa");
    }

    var chapterList = [];
    var parts = doc.select(".bai-viet-box .post-page-numbers");

    for (var i = 0; i < parts.size(); i++) {
        var part = parts.get(i);
        var name = part.text().trim();
        var href = part.attr("href");

        chapterList.push({
            name: name || ("Phần " + (i + 1)),
            url: href ? normalizeUrl(href) : targetUrl,
            host: BASE_URL
        });
    }

    // Truyện hợp lệ chỉ có 1 phần (không có thanh phân trang .post-page-numbers)
    if (chapterList.length === 0) {
        chapterList.push({
            name: "Phần 1 (Đọc ngay)",
            url: targetUrl,
            host: BASE_URL
        });
    }

    return Response.success(chapterList);
}