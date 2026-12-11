load('config.js');

function execute(url, page) {
    if (!page) page = "1";
    var currentPageNum = parseInt(page, 10);
    if (isNaN(currentPageNum) || currentPageNum < 1) currentPageNum = 1;

    var requestUrl = normalizeUrl(url);
    if (currentPageNum > 1) {
        if (requestUrl.indexOf("?") !== -1) {
            requestUrl += "&page=" + currentPageNum;
        } else {
            requestUrl = requestUrl.replace(/\/$/, "") + "?page=" + currentPageNum;
        }
    }

    var response = httpGet(requestUrl);
    if (!response || !response.ok) {
        return Response.error("Không thể tải danh sách truyện");
    }

    var doc = response.html();
    var bookList = [];
    var items = doc.select(".noibat");

    for (var i = 0; i < items.size(); i++) {
        var item = items.get(i);
        var aEls = item.select("a");
        if (aEls.size() === 0) continue;

        var h3Els = aEls.select("h3");
        var name = h3Els.size() > 0 ? h3Els.text().trim() : aEls.text().trim();
        var link = aEls.attr("href");
        var desc = item.select("span").text().trim();

        if (name && link && link.indexOf("/truyen-sex/") !== -1) {
            bookList.push({
                name: name,
                link: normalizeUrl(link),
                cover: makeAvatarCover(name),
                description: desc || "Xem chi tiết",
                host: BASE_URL
            });
        }
    }

    var nextPageNum = currentPageNum + 1;
    var hasNext = bookList.length > 0 && (
        doc.select("ul.pagination a[rel='next']").size() > 0 ||
        doc.select("ul.pagination a[href$='page=" + nextPageNum + "']").size() > 0 ||
        doc.select("ul.pagination a[href*='page=" + nextPageNum + "&']").size() > 0
    );

    return Response.success(bookList, hasNext ? String(nextPageNum) : "");
}