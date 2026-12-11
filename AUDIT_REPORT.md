Conversation Log
# VBOOK EXTENSION — COMPREHENSIVE TECHNICAL AUDIT

Bạn là Senior Software Engineer chuyên phân tích, kiểm thử và bảo trì hệ thống VBook Extensions.

Nhiệm vụ: Kiểm tra toàn diện extension VBook hiện tại dựa trên mã nguồn thực tế trong repository. Mục tiêu là xác định lỗi, rủi ro tương thích, lỗi logic, lỗi xử lý dữ liệu và các vấn đề có thể khiến extension không hoạt động trên VBook.

## 1. NGUYÊN TẮC BẮT BUỘC

- Đọc toàn bộ cấu trúc dự án trước khi đánh giá.
- Không tự giả định API, schema hoặc hành vi của VBook.
- Đối chiếu với tài liệu và extension mẫu tương thích với phiên bản VBook mục tiêu.
- Không kết luận một chức năng hoạt động nếu chưa có bằng chứng.
- Không tạo kết quả test giả.
- Không bỏ qua lỗi chỉ vì code có vẻ hợp lý.
- Không tự ý thay đổi mã nguồn trong giai đoạn Audit.
- Phân biệt rõ lỗi đã xác nhận, nghi vấn và vấn đề chưa thể kiểm chứng.
- Nếu thiếu môi trường hoặc dữ liệu kiểm thử, phải ghi rõ.
- Không xóa, ghi đè hoặc làm mất dữ liệu hiện có.

## 2. KIỂM TRA CẤU TRÚC DỰ ÁN

Kiểm tra:
- Cấu trúc thư mục.
- Các file bắt buộc.
- plugin.json và schema.
- Tên file, đường dẫn, phân biệt chữ hoa/chữ thường.
- Các module JavaScript.
- Các dependency.
- Tài nguyên icon, ảnh và dữ liệu.
- File cấu hình và manifest.
- Các file thừa, thiếu hoặc không được sử dụng.
- Đường dẫn tương đối và tuyệt đối.

Xác định khả năng đóng gói extension thành ZIP đúng chuẩn VBook.

## 3. KIỂM TRA TƯƠNG THÍCH VBOOK

Kiểm tra:
- Schema plugin.json.
- Metadata và version.
- Các trường bắt buộc.
- Cách khai báo module.
- API mà extension sử dụng.
- Cách đăng ký các hàm xử lý.
- Cách VBook gọi từng module.
- Kiểu dữ liệu đầu vào và đầu ra.
- Cơ chế truyền dữ liệu giữa các màn hình.
- Khả năng tương thích với phiên bản VBook mục tiêu.

Không tự tạo API giả hoặc sử dụng API chưa được xác minh.

## 4. KIỂM TRA CHỨC NĂNG

Nếu là extension đọc tiểu thuyết, kiểm tra:

### Trang chủ
- Khởi tạo nguồn.
- Danh sách truyện.
- Phân trang.
- Phân loại và danh mục.
- Truyện đề xuất.
- Xử lý khi không có dữ liệu.

### Tìm kiếm
- Tìm kiếm từ khóa tiếng Việt và tiếng Trung.
- URL encoding.
- Ký tự đặc biệt.
- Từ khóa rỗng.
- Kết quả không có truyện.
- Phân trang tìm kiếm.
- Xử lý lỗi HTTP.

### Chi tiết truyện
- Tên truyện.
- Tác giả.
- Mô tả.
- Ảnh bìa.
- Trạng thái.
- Danh sách chương.
- URL truyện.
- Dữ liệu thiếu hoặc không hợp lệ.

### Danh sách chương
- Phân trang chương.
- Thứ tự chương.
- Chương trùng lặp.
- Chương bị thiếu.
- URL chương.
- Truyện có nhiều trang chương.

### Nội dung chương
- Tải nội dung.
- Phân tích HTML.
- Làm sạch nội dung.
- Giữ nguyên xuống dòng.
- Loại bỏ quảng cáo.
- Loại bỏ nội dung không cần thiết.
- Xử lý chương rỗng.
- Xử lý chương bị lỗi.
- Nội dung dài.
- Nội dung tiếng Trung và Unicode.

Nếu extension có chức năng khác, phải kiểm tra thêm toàn bộ chức năng tương ứng.

## 5. KIỂM TRA HTTP VÀ WEB SCRAPING

Kiểm tra:
- URL và endpoint.
- HTTP method.
- Header và User-Agent.
- Cookie.
- Redirect.
- Timeout.
- Retry.
- HTTP 403, 404, 429, 500, 502, 503, 504.
- HTML thay đổi cấu trúc.
- Selector CSS/XPath.
- API JSON.
- Encoding.
- Rate limiting.
- Cloudflare và các cơ chế chống bot.
- Kết nối mạng không ổn định.

Phân biệt lỗi do website nguồn, mạng và lỗi do extension.

## 6. KIỂM TRA JAVASCRIPT

Kiểm tra:
- Syntax error.
- ReferenceError.
- TypeError.
- Undefined/null.
- Async/await.
- Promise rejection.
- Race condition.
- Xử lý exception.
- Biến toàn cục.
- Scope.
- Memory leak.
- Logic sai.
- Hàm không được sử dụng.
- Code trùng lặp.
- Dependency không cần thiết.

Đặc biệt kiểm tra khả năng tương thích với JavaScript runtime mà VBook thực sự sử dụng.

## 7. KIỂM TRA BẢO MẬT

Kiểm tra:
- URL injection.
- HTML injection.
- JavaScript injection.
- XSS nếu có WebView.
- Xử lý dữ liệu không đáng tin cậy.
- Rò rỉ token, cookie, API key.
- Ghi log dữ liệu nhạy cảm.
- Dependency độc hại.
- Truy cập tài nguyên ngoài dự kiến.
- Các hành vi có thể gây ảnh hưởng dữ liệu người dùng.

Không tự gửi dữ liệu hoặc thông tin cá nhân ra ngoài trong quá trình kiểm tra.

## 8. KIỂM TRA HIỆU NĂNG VÀ ĐỘ ỔN ĐỊNH

Đánh giá:
- Số lượng request.
- Request trùng lặp.
- Thời gian phản hồi.
- Bộ nhớ sử dụng.
- Xử lý danh sách lớn.
- Tải nội dung chương dài.
- Cache.
- Phân trang.
- Khả năng hoạt động trên Android cấu hình thấp.
- Khả năng phục hồi sau lỗi mạng.

Không tự đặt ra benchmark nếu chưa thực sự đo được.

## 9. KIỂM THỬ THỰC TẾ

Thực hiện các kiểm tra phù hợp với môi trường:

- Syntax check.
- Static analysis.
- Unit test.
- Integration test.
- Mock HTTP response.
- Test HTML parser.
- Test JSON parser.
- Test URL.
- Test dữ liệu rỗng.
- Test dữ liệu lỗi.
- Test timeout.
- Test retry.
- Test đóng gói ZIP.
- Kiểm tra file ZIP sau khi giải nén.

Nếu có thể truy cập website nguồn, kiểm thử bằng request thực tế với tần suất hợp lý.

Không giả lập kết quả thành kiểm thử thực tế.

## 10. KIỂM TRA BUILD VÀ PHÁT HÀNH

Kiểm tra:
- ZIP có đúng cấu trúc không.
- plugin.json có hợp lệ không.
- Đường dẫn module có chính xác không.
- Thiếu file nào không.
- File thừa nào không.
- Version có đồng bộ không.
- Extension có thể cài đặt không.
- URL tải file có truy cập công khai không.
- Registry có đúng schema không.
- URL GitHub Raw có hoạt động không.
- Có thể cập nhật phiên bản mà không làm hỏng bản cũ không.

Phân biệt lỗi của extension với lỗi của registry hoặc quy trình phân phối.

## 11. PHÂN LOẠI LỖI

Mỗi phát hiện phải có:

- ID.
- Tên lỗi.
- Mức độ: CRITICAL / HIGH / MEDIUM / LOW / INFO.
- File và vị trí dòng.
- Mô tả.
- Nguyên nhân.
- Bằng chứng.
- Điều kiện tái hiện.
- Ảnh hưởng.
- Hướng sửa.
- Mức độ chắc chắn.

Không báo cáo vấn đề chung chung nếu không chỉ ra được bằng chứng.

## 12. BÁO CÁO CUỐI CÙNG

Xuất báo cáo theo cấu trúc:

### A. Tổng quan
- Tên extension.
- Phiên bản.
- Cấu trúc.
- Môi trường kiểm tra.
- Tình trạng tổng thể.

### B. Bảng kết quả
- Hạng mục.
- Trạng thái PASS / FAIL / PARTIAL / NOT TESTED.
- Bằng chứng.
- Ghi chú.

### C. Danh sách lỗi
Sắp xếp theo mức độ nghiêm trọng.

### D. Khả năng tương thích
Đánh giá với VBook và runtime mục tiêu.

### E. Hiệu năng và bảo mật
Các rủi ro đã xác nhận và chưa xác minh.

### F. Đánh giá khả năng phát hành
- Có thể phát hành.
- Cần sửa trước khi phát hành.
- Chưa đủ dữ liệu để kết luận.

### G. Kế hoạch khắc phục
Sắp xếp theo mức ưu tiên và phụ thuộc kỹ thuật.

### H. Kết luận
Đưa ra nhận định dựa trên bằng chứng, không đánh giá quá mức.

## 13. QUY TẮC THỰC THI

Giai đoạn hiện tại CHỈ AUDIT.

Không tự ý sửa code, refactor, đổi API, đổi cấu trúc hoặc nâng cấp dependency.

Hãy bắt đầu bằng việc khảo sát repository, xác định tài liệu tham chiếu và phiên bản VBook mục tiêu. Sau đó tiến hành kiểm tra theo từng hạng mục.

Nếu thiếu thông tin cần thiết, hãy liệt kê chính xác những gì còn thiếu thay vì đoán.

Kết thúc bằng báo cáo kỹ thuật đầy đủ và đề xuất thứ tự sửa lỗi.
BÁO CÁO KIỂM TOÀN KỸ THUẬT EXTENSION VBOOK (truyensexvn1)

Phạm vi kiểm toán: Extension hiện tại đang mở trong workspace tại truyensexvn1/ (phiên bản 3, chưa commit/untracked trong git; lưu ý trong repository còn có thư mục song song chưa commit truyensexvn/ phiên bản 2). Quá trình audit chỉ đọc mã nguồn, kiểm tra gói ZIP, kiểm thử read-only qua vbook.js test và kiểm tra HTTP nguồn thực tế; không sửa bất kỳ file nào.

A. Tổng quan
Tên extension: Truyện Sex VN (type: "novel", tag: "nsfw", tác giả Z_Tensei)
Phiên bản: 3 (metadata.version: 3 trong plugin.json)
Cấu trúc thư mục truyensexvn1/:
plugin.json (1.046 bytes)
icon.png (8.488 bytes, PNG 128×128 hợp lệ)
plugin.zip (16.336 bytes — file build nằm ngay trong thư mục nguồn extension)
src/: chap.js (2.713 B), config.js (2.406 B), detail.js (1.923 B), gen.js (3.208 B), genre.js (1.409 B), home.js (607 B), search.js (1.693 B), toc.js (1.912 B).
Tài liệu tham chiếu đối chiếu: extension-api.md, .agents/skills/vbook-extensions/reference/runtime.md, .agents/skills/vbook-extensions/reference/type-contracts.md, .agents/skills/vbook-extensions/reference/verify-checklist.md, và danh mục gốc plugin.json.
Môi trường kiểm thử thực tế:
Thiết bị vBook thật qua developer server: realme RMX3611 @ http://192.168.1.2:8080 chạy qua node .agents/skills/vbook-extensions/scripts/vbook.js test truyensexvn1 ....
Kiểm tra HTTP từ máy Windows PC: kết nối trực tiếp tới https://www.truyensexvn.com/ bị timeout sau 5007 ms (curl: (28)), trong khi truy cập qua Cloudflare Worker https://vbook-proxy.ktluu729.workers.dev/?url=... và từ thiết bị RMX3611 thành công.
Tình trạng tổng thể: CHƯA ĐẠT CHUẨN PHÁT HÀNH — Extension chạy được luồng đọc cơ bản ở mức tối thiểu trên thiết bị Android test, nhưng tồn tại lỗi vòng lặp phân trang vô hạn ở cả search.js và gen.js, 3/5 tab trang chủ trỏ sai URL dẫn đến hiển thị lặp trang chủ, sai tên API lưu trữ (LocalStorage) khiến cấu hình DOMAIN/PROXY_URL hoàn toàn vô tác dụng, ảnh bìa lỗi (0 byte), kiểm tra phần tử HTML bằng truthiness (.first()) làm vô hiệu hóa fallback và xử lý lỗi 404, cùng rủi ro quyền riêng tư/phụ thuộc khi gửi mọi URL qua Cloudflare Worker bên thứ ba.
B. Bảng kết quả
Hạng mục	Trạng thái	Bằng chứng	Ghi chú
Cấu trúc dự án & giới hạn kích thước	PARTIAL	plugin.json 1.046 B, icon.png 8.488 B (PNG 128×128), 8 file src/*.js ≤ 3,2 KB	Thừa plugin.zip trong thư mục nguồn; config.js không được nạp ở 4 script chính; còn thư mục truyensexvn/ song song chưa dọn.
Schema plugin.json & tương thích VBook	PARTIAL	Test trên RMX3611 chạy được home/genre/gen/search/detail/toc/chap	config.DOMAIN và config.PROXY_URL khai báo nhưng không được script đọc; metadata.regexp không cho https?:// tùy chọn và khớp cả homepage/genre; dùng trường legacy locale: "vi_VN", language, tag: "nsfw".
Trang chủ (home.js + gen.js)	FAIL	vbook.js test 5 tab home.js + kiểm tra <title> HTML nguồn	3/5 URL trong home.js (/truyen-sex-dai-tap/, /truyen-sex-ngan/, /top-luot-xem/) sai đường dẫn → server trả về cùng danh sách trang chủ; gen.js trang cuối may-bay page 25 vẫn trả "data2": "26".
Thể loại (genre.js + gen.js)	PARTIAL	Kiểm tra <title> 11 URL của genre.js đều khớp đúng chuyên mục	Lỗi phân trang vô hạn ở gen.js vẫn xảy ra trên trang cuối của danh mục.
Tìm kiếm (search.js)	FAIL	vbook.js test truyensexvn1 search.js với "em" (p1, p15, p9999), "xyznotfound999999", "", "a&b+c", "测试"	Luôn trả "data2": String(page+1) kể cả khi data: [] hoặc ở trang cuối 15 (vòng lặp vô hạn); tìm "测试" trả về danh sách trang chủ; không dùng proxy fallback nếu ISP chặn; cover trả về favicon.ico rỗng 0 byte.
Chi tiết truyện (detail.js)	FAIL	vbook.js test truyensexvn1 detail.js trên con-duong-cuckold/phan-1, vo-sep-uot-at..., và URL không tồn tại	description lấy nhầm #content p đầu tiên ("Chương 1"); cover dùng /favicon.ico (0 byte); author/ongoing hardcode; URL 404 trả code: 0 với name: "Truyện sex Mới cập nhật".
Danh sách chương (toc.js)	PARTIAL	vbook.js test truyensexvn1 toc.js trên truyện 1 phần, 2 phần, 192 phần, 500 phần (vuong-truong-sinh-quyen-8/phan-1)	Lấy đủ 1–500 phần đúng thứ tự; nhưng trên URL không tồn tại vẫn trả code: 0 với chương giả "Phần 1 (Đọc ngay)" thay vì báo lỗi.
Nội dung chương (chap.js)	PARTIAL	vbook.js test truyensexvn1 chap.js trên con-duong-cuckold/phan-1, phan-2, vo-sep-uot-at..., và URL 404	Trích xuất văn bản sạch ổn, giữ đoạn <p>; nhưng sót quảng cáo Telegram (@Alohaxxxx), không trả data2 (tên chương), và URL không tồn tại trả code: 0 với data: "<br>".
HTTP, Proxy & Xử lý lỗi mạng	FAIL	PC curl trực tiếp timeout (28); corsproxy.io trả 403; allorigins.win timeout; config.js gọi res.status()	4 nơi viết httpGet khác nhau; config.js dùng res.status() (hàm không tồn tại); search.js không có proxy fallback; không có timeout rõ ràng cho proxy công cộng chết.
Tương thích JavaScript Runtime (Rhino / iOS)	PARTIAL	Chạy được trên Android RMX3611 (const, let, .includes, .endsWith chạy không lỗi)	Dùng API không tồn tại LocalStorage.get(...); chưa kiểm chứng được trên vBook iOS (JSCore/native bridge) và vBook bản cũ hơn.
Bảo mật & Quyền riêng tư	FAIL	Kiểm tra mã nguồn gen.js, detail.js, toc.js, chap.js, config.js	Mọi request trong gen.js, detail.js, toc.js gửi URL người dùng xem trước tiên qua bên thứ ba vbook-proxy.ktluu729.workers.dev; không sanitize/validate URL cấu hình proxy; chap.js giữ HTML thô sau khi chỉ xóa một số thẻ.
Build, ZIP & Phát hành	PARTIAL	Đối chiếu nội dung truyensexvn1/plugin.zip với đĩa và plugin.json gốc	plugin.zip khớp schema các file hiện có nhưng chứa sẵn trong thư mục extension; chưa đăng ký trong plugin.json gốc; chưa cài thử bằng vbook.js install (theo quy tắc chỉ audit).
C. Danh sách lỗi (Sắp xếp theo mức độ nghiêm trọng)
[BUG-01] Vòng lặp phân trang vô hạn và trả sai kiểu data2 trong search.js
Mức độ: CRITICAL
File & dòng: search.js
Mô tả: search.js luôn trả về data2 = String(parseInt(page, 10) + 1) ở mọi trang, kể cả khi kết quả tìm kiếm rỗng (data: []) hoặc đang ở trang cuối cùng thực tế. Khi không có trang kế tiếp (trong trường hợp fallback), lại khởi tạo let next = null thay vì "".
Nguyên nhân: Dòng 42 dùng let nextEl = doc.select(".pagination .next, a.next, a:contains(Tiếp)").first(); rồi kiểm tra if (nextEl) (dòng 43). Theo extension-api.md (mục HTML Parsing, dòng 1745) và runtime.md (dòng 43), .first() trên selection rỗng trả về một HtmlElement rỗng (object truthy trong JS), không bao giờ trả null. Ngoài ra, trang nguồn thực tế dùng Bootstrap pagination <ul class="pagination">...<a class="page-link" rel="next">, không có class .pagination .next hay a.next hay chữ "Tiếp".
Bằng chứng:
vbook.js test truyensexvn1 search.js "xyznotfound999999" "" → { "code": 0, "data": [], "data2": "2" }
vbook.js test truyensexvn1 search.js "" "" → { "code": 0, "data": [], "data2": "2" }
vbook.js test truyensexvn1 search.js "em" "15" (trang cuối thực tế của từ khóa "em", HTML có <li class="page-item disabled" aria-label="Next &raquo;">) → { "code": 0, "data": [...], "data2": "16" }
vbook.js test truyensexvn1 search.js "em" "9999" → { "code": 0, "data": [], "data2": "10000" }
Điều kiện tái hiện: Mọi truy vấn tìm kiếm trên VBook khi cuộn hết danh sách hoặc tìm từ khóa không có kết quả.
Ảnh hưởng: VBook tiếp tục gọi search.js với page = 2, 3, 4... vô hạn (infinite scroll không dừng), gây treo/spam request tới server nguồn.
Hướng sửa: Kiểm tra tồn tại trang kế tiếp bằng !doc.select("ul.pagination a[rel='next']").isEmpty() (hoặc .size() > 0) kèm bookList.length > 0, và trả "" khi hết trang (Response.success(bookList, hasNext ? nextPage : "")).
Mức độ chắc chắn: Đã xác nhận 100%.
[BUG-02] Vòng lặp phân trang vô hạn ở trang cuối và trả null khi hết dữ liệu trong gen.js
Mức độ: CRITICAL
File & dòng: gen.js
Mô tả: Tại trang cuối cùng còn truyện của danh mục/danh sách, gen.js vẫn trả về data2 = String(currentPageNum + 1) thay vì "". Khi danh sách rỗng (page=9999), trả về data2: null thay vì chuỗi rỗng "" theo contract (runtime.md dòng 16).
Nguyên nhân: Dòng 84 dùng let hasNextLink = doc.select("a[href*='page=" + nextPageNum + "']").first(); và dòng 85 kiểm tra if (hasNextLink && bookList.length > 0). Vì .first() luôn trả về HtmlElement truthy, điều kiện hasNextLink luôn đúng trên mọi trang có ít nhất 1 truyện!
Bằng chứng:
vbook.js test truyensexvn1 gen.js "https://www.truyensexvn.com/the-loai/may-bay" "25" (trang 25 là trang cuối cùng của chuyên mục may-bay) → trả về 20 truyện và "data2": "26".
vbook.js test truyensexvn1 gen.js "https://www.truyensexvn.com/the-loai/truyen-teen" "9999" → trả về { "code": 0, "data": [], "data2": null }.
Điều kiện tái hiện: Cuộn đến trang cuối cùng của bất kỳ tab trang chủ hoặc thể loại nào có phân trang.
Ảnh hưởng: App liên tục tải thêm trang N+1 rỗng sau trang cuối (hoặc bị server fallback hiển thị lặp lại). Giá trị null ở data2 cũng vi phạm hợp đồng Response.success(items, "").
Hướng sửa: Dùng doc.select("a[href*='page=" + nextPageNum + "']").size() > 0 && bookList.length > 0 (hoặc kiểm tra ul.pagination a[rel='next']), khởi tạo let next = "";.
Mức độ chắc chắn: Đã xác nhận 100%.
[BUG-03] 3/5 tab trong home.js trỏ sai URL của website nguồn
Mức độ: HIGH
File & dòng: home.js
Mô tả: 3 tab "Dài Tập", "Truyện Ngắn", "Top Lượt Xem" dùng URL không tồn tại trên site (.../truyen-sex-dai-tap/, .../truyen-sex-ngan/, .../top-luot-xem/). Server nguồn không trả HTTP 404 mà phục vụ lại nguyên trang chủ, khiến 4/5 tab trang chủ hiển thị danh sách giống hệt nhau.
Nguyên nhân: HTML navbar thực tế của www.truyensexvn.com (đã xác minh trực tiếp qua proxy) dùng đường dẫn /the-loai/truyen-sex-dai-tap, /the-loai/truyen-sex-ngan, và /top/luot-xem.
Bằng chứng:
Kiểm tra <title> qua worker proxy:
https://www.truyensexvn.com/truyen-sex-dai-tap/ → Truyện sex 18+ - Web Xem Truyện người Lớn Miễn Phí (trang chủ)
https://www.truyensexvn.com/truyen-sex-ngan/ → Truyện sex 18+ - Web Xem Truyện người Lớn Miễn Phí (trang chủ)
https://www.truyensexvn.com/top-luot-xem/ → Truyện sex 18+ - Web Xem Truyện người Lớn Miễn Phí (trang chủ)
https://www.truyensexvn.com/top/luot-xem → Top lượt xem - Truyện sex 18+ - Web Xem Truyện người Lớn Miễn Phí
vbook.js test truyensexvn1 gen.js trên cả 3 URL sai đều trả về đúng danh sách của trang chủ ([phi lời nhuận]..., Cô giáo mầm non...), trong khi /the-loai/truyen-sex-dai-tap và /top/luot-xem trả về đúng dữ liệu chuyên mục/top xem.
Điều kiện tái hiện: Mở 3 tab "Dài Tập", "Truyện Ngắn", "Top Lượt Xem" trên màn hình Trang chủ.
Ảnh hưởng: Người dùng không thể xem truyện dài tập, truyện ngắn, hay top lượt xem từ Trang chủ.
Hướng sửa: Sửa URL trong home.js (và nên dùng URL tương đối hoặc lấy từ DOMAIN theo config.js) thành /the-loai/truyen-sex-dai-tap, /the-loai/truyen-sex-ngan, /top/luot-xem.
Mức độ chắc chắn: Đã xác nhận 100%.
[BUG-04] Dùng sai API lưu trữ (LocalStorage) và bỏ qua hoàn toàn cấu hình DOMAIN / PROXY_URL trong plugin.json
Mức độ: HIGH
File & dòng:
plugin.json
config.js
gen.js
detail.js
toc.js
chap.js
Mô tả: plugin.json khai báo 2 thiết lập tĩnh DOMAIN và PROXY_URL, khiến VBook inject 2 hằng DOMAIN và PROXY_URL vào mỗi script. Tuy nhiên không script nào sử dụng DOMAIN hay PROXY_URL. Thay vào đó, tất cả script đều hardcode https://www.truyensexvn.com và https://vbook-proxy.ktluu729.workers.dev/?url=, rồi cố đọc LocalStorage.get("cf_proxy") / LocalStorage.get("proxy") / LocalStorage.get("proxy_mode").
Nguyên nhân: LocalStorage (viết hoa) với phương thức .get() không tồn tại trong VBook API (extension-api.md dòng 1752–1764 chỉ có localStorage.getItem(key) cho lưu trữ nội bộ và localConfig.getItem(key) cho dynamic config, còn static config trong plugin.json được inject thẳng thành biến toàn cục DOMAIN, PROXY_URL).
Bằng chứng: Đối chiếu toàn bộ extension-api.md không có ký hiệu LocalStorage; trong toàn bộ truyensexvn1/src/*.js, kết quả quét tĩnh cho thấy DOMAIN và PROXY_URL xuất hiện 0 lần.
Điều kiện tái hiện: Người dùng đổi Domain (khi trang đổi tên miền) hoặc nhập Proxy URL trong phần Cài đặt extension trên VBook.
Ảnh hưởng: Mọi cài đặt của người dùng trong VBook hoàn toàn vô tác dụng; extension luôn gửi traffic tới domain cứng và worker cứng.
Hướng sửa: Chuẩn hóa dùng chung load('config.js'), đọc DOMAIN (gán vào BASE_URL trong try/catch có fallback) và PROXY_URL từ biến static config được VBook inject.
Mức độ chắc chắn: Đã xác nhận 100%.
[BUG-05] config.js không được nạp ở 4 script chính và chứa lỗi gọi res.status() như hàm
Mức độ: HIGH
File & dòng:
config.js
search.js
gen.js, detail.js, toc.js, chap.js
Mô tả:
config.js có dòng if (res && res.ok && res.status() >= 200 && res.status() < 300) — trong khi theo extension-api.md dòng 1631, response.status là thuộc tính số nguyên (int), không phải hàm! Gọi res.status() sẽ ném TypeError và bị nuốt âm thầm trong try/catch, khiến bước tải thẳng trong config.js luôn thất bại 100%.
gen.js, detail.js, toc.js, chap.js đều copy-paste lại hàm httpGet riêng (mỗi file một logic và thứ tự ưu tiên khác nhau), không hề load('config.js').
search.js là file duy nhất gọi load('config.js'), nhưng lại không dùng httpGet hay BASE_URL mà gọi thẳng fetch(searchUrl) và không kiểm tra res.ok trước hoặc phòng trường hợp mạng/ISP chặn (trên PC thử trực tiếp đã timeout).
Bằng chứng: extension-api.md dòng 1631 (response.status; // HTTP status code (int)), và quan sát thực tế trên 5 file JS trong truyensexvn1/src/.
Điều kiện tái hiện: Khi người dùng dùng mạng bị nhà mạng chặn truyensexvn.com (như mạng PC thử nghiệm bị timeout curl: (28)), search.js sẽ thất bại vì không có proxy fallback; hoặc nếu bất kỳ script nào gọi httpGet từ config.js, bước direct fetch luôn văng TypeError.
Ảnh hưởng: Code trùng lặp, hành vi tải mạng thiếu nhất quán giữa các màn hình (tìm kiếm lỗi trong khi danh sách vẫn mở được qua proxy, hoặc ngược lại), bảo trì rất dễ sót.
Hướng sửa: Dùng duy nhất 1 httpGet và normalizeUrl trong config.js, sửa res.status() → res.status, và gọi load('config.js') + httpGet(...) thống nhất ở gen.js, search.js, detail.js, toc.js, chap.js.
Mức độ chắc chắn: Đã xác nhận 100%.
[BUG-06] Toàn bộ kiểm tra .first() trong gen.js, search.js, detail.js, chap.js bị sai ngữ nghĩa jsoup/vBook, vô hiệu hóa fallback & xử lý trang lỗi
Mức độ: HIGH
File & dòng:
gen.js
search.js
detail.js
chap.js
Mô tả: Tất cả các dòng sau dùng sai kiểm tra truthiness trên kết quả .first():
gen.js:66 & search.js:25: linkEl.select("h3").first() ? linkEl.select("h3").text().trim() : linkEl.text().trim() → nhánh : linkEl.text().trim() là dead code; nếu không có <h3>, name thành "" (app sẽ drop item).
detail.js:37-38: phdrEl ? phdrEl.text().trim() : doc.select("h1, title").text().trim() → nhánh fallback h1, title là dead code.
detail.js:41-42: descEl ? descEl.text().trim() : "Truyện cập nhật tại truyensexvn.com" → fallback không bao giờ chạy; nếu #content p rỗng hoặc không tồn tại, description trả "".
chap.js:34-37: if (!contentEl) contentEl = doc.select(".entry-content, article").first(); và if (contentEl) → .entry-content, article là dead code; khi #content không có trên trang, if (contentEl) vẫn vào nhánh Response.success(...) trả nội dung rỗng thay vì Response.error(...).
Nguyên nhân: HtmlElements.first() trả về HtmlElement rỗng (truthy), không phải null.
Bằng chứng: extension-api.md dòng 1745–1746; thực nghiệm vbook.js test truyensexvn1 detail.js "https://www.truyensexvn.com/truyen-sex/nonexistent-story-xyz-123/phan-1" trả description: "", và chap.js trên cùng URL trả { "code": 0, "data": "<br>" }.
Điều kiện tái hiện: Khi trang đổi selector hoặc khi truy cập URL lỗi/trang chủ bị redirect.
Ảnh hưởng: Fallback hoàn toàn không hoạt động; lỗi không được báo mà âm thầm trả dữ liệu rỗng/<br>.
Hướng sửa: Thay kiểm tra truthiness bằng !el.isEmpty() / doc.select(...).size() > 0 / el.text().trim() !== "" theo runtime.md.
Mức độ chắc chắn: Đã xác nhận 100%.
[BUG-07] detail.js lấy nhầm đoạn văn đầu chương làm description và search.js/detail.js trỏ ảnh bìa tới favicon.ico 0 byte
Mức độ: HIGH
File & dòng:
detail.js
search.js
Mô tả:
Trang chi tiết của truyensexvn.com (dùng chung trang đọc /phan-1) không có khối mô tả riêng; thẻ #content p đầu tiên chính là dòng mở đầu của Chương 1 (ví dụ <p><strong>Chương 1</strong></p>). Do đó detail.js hiển thị mô tả truyện chỉ là "Chương 1".
search.js:33 và detail.js:46 gán cover: "https://www.truyensexvn.com/favicon.ico". Qua kiểm tra HTTP thực tế, /favicon.ico trả về Content-Length: 0 (file rỗng, không phải ảnh hợp lệ), trong khi icon thực của site nằm tại /images/favicon.ico (1491 bytes PNG) và og:image tại /images/logo.png. (Trong khi gen.js dùng https://ui-avatars.com/api/...).
Bằng chứng:
vbook.js test truyensexvn1 detail.js "https://www.truyensexvn.com/truyen-sex/con-duong-cuckold/phan-1" → "description": "Chương 1", "cover": "https://www.truyensexvn.com/favicon.ico".
curl.exe -s -i "https://vbook-proxy.ktluu729.workers.dev/?url=https%3A%2F%2Fwww.truyensexvn.com%2Ffavicon.ico" → HTTP/1.1 200 OK, Content-Length: 0.
curl.exe -s -i "https://vbook-proxy.ktluu729.workers.dev/?url=https%3A%2F%2Fwww.truyensexvn.com%2Fimages%2Ffavicon.ico" → Content-Length: 1491, PNG hợp lệ.
Điều kiện tái hiện: Mở bất kỳ truyện nào từ tìm kiếm hoặc vào màn hình chi tiết truyện.
Ảnh hưởng: Ảnh bìa ở kết quả tìm kiếm và trang chi tiết bị lỗi/trống; mô tả truyện vô nghĩa ("Chương 1").
Hướng sửa: Dùng thống nhất ảnh mặc định hợp lệ (ví dụ og:image / /images/favicon.ico hoặc ui-avatars.com theo tên truyện ở detail.js); với description, bỏ qua dòng tiêu đề ngắn như "Chương 1"/"Phần 1" hoặc trích đoạn mở đầu dài hơn/lấy nhiều <p> đầu ghép thành tóm tắt (ví dụ ~250–300 ký tự).
Mức độ chắc chắn: Đã xác nhận 100%.
[BUG-08] Trang nguồn redirect/fallback 404 về trang chủ (HTTP 200), làm detail.js, toc.js, chap.js trả code: 0 giả trên URL hỏng
Mức độ: MEDIUM
File & dòng:
detail.js
toc.js
chap.js
Mô tả: Khi yêu cầu URL truyện không tồn tại (/truyen-sex/nonexistent-story-xyz-123/phan-1), server nguồn (hoặc proxy theo redirect) trả về HTTP 200 OK chứa HTML trang chủ (Truyện sex Mới cập nhật). detail.js nhận .phdr của trang chủ làm tên truyện; toc.js tạo chương giả "Phần 1 (Đọc ngay)"; chap.js xóa .phdr rồi trả về Response.success("<br>") thay vì báo lỗi.
Bằng chứng: Kết quả vbook.js test trên URL https://www.truyensexvn.com/truyen-sex/nonexistent-story-xyz-123/phan-1:
detail.js → code: 0, name: "Truyện sex Mới cập nhật", description: ""
toc.js → code: 0, [{ name: "Phần 1 (Đọc ngay)", url: ".../nonexistent..." }]
chap.js → code: 0, data: "<br>"
Điều kiện tái hiện: Truyện bị xóa khỏi website nguồn hoặc người dùng dán URL sai định dạng (/truyen-sex/ten-truyen thiếu /phan-1 cũng trả về trang chủ trên site này).
Ảnh hưởng: App tưởng tải thành công và lưu chương rỗng <br> vào cache/lịch sử đọc thay vì thông báo truyện/chương không tồn tại.
Hướng sửa: Kiểm tra dấu hiệu trang truyện hợp lệ (ví dụ URL thực response.url hoặc link[rel=canonical] có chứa /truyen-sex/, .noibat không tồn tại trên trang đọc, hoặc sau khi làm sạch nội dung chap.js kiểm tra contentEl.text().trim().length > 0) trước khi trả Response.success; nếu là trang chủ/rỗng thì trả Response.error(...).
Mức độ chắc chắn: Đã xác nhận 100%.
[BUG-09] Gửi toàn bộ URL người dùng truy cập qua Cloudflare Worker bên thứ ba trước khi tải trực tiếp & dùng proxy công cộng đã chết/403
Mức độ: MEDIUM (Bảo mật/Quyền riêng tư & Độ ổn định)
File & dòng:
gen.js
detail.js
toc.js
chap.js
config.js
Mô tả:
gen.js, detail.js, toc.js ưu tiên gọi https://vbook-proxy.ktluu729.workers.dev/?url=... trước khi thử kết nối trực tiếp. Mọi lịch sử duyệt/đọc truyện nhạy cảm (18+) của người dùng mặc định đi qua server worker cá nhân không do VBook kiểm soát, tạo rủi ro rò rỉ lịch sử truy cập và single point of failure (nếu worker hết quota free 100k req/ngày của Cloudflare hoặc bị gỡ, toàn bộ request chịu thêm latency/lỗi trước khi fallback).
Proxy công cộng corsproxy.io trả về HTTP 403 Forbidden và api.allorigins.win timeout khi kiểm tra thực tế; chap.js và config.js vẫn giữ làm fallback không có timeout ngắn, làm chậm thêm khi tải lỗi.
Bằng chứng:
curl.exe -s -I "https://corsproxy.io/?url=https%3A%2F%2Fwww.truyensexvn.com%2F" → HTTP/1.1 403 Forbidden.
curl.exe -s -I "https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.truyensexvn.com%2F" → timeout không phản hồi trong 8s.
Thứ tự ưu tiên trong gen.js:21-31 gọi cf + encodeURIComponent(url) trước fetch(url).
Điều kiện tái hiện: Mọi thao tác mở danh sách, chi tiết, mục lục trên mọi thiết bị.
Ảnh hưởng: Rò rỉ telemetry/lịch sử URL cho bên thứ ba ngay cả khi thiết bị truy cập trực tiếp được; tăng độ trễ và điểm chết phụ thuộc.
Hướng sửa: Mặc định thử tải trực tiếp (fetch(url, { timeout: 10000 })) trước; chỉ dùng proxy khi kết nối trực tiếp lỗi/bị chặn và khi người dùng chủ động cấu hình PROXY_URL trong plugin.json (hoặc toggle bật proxy dự phòng rõ ràng trong phần mô tả). Loại bỏ corsproxy.io và allorigins.win nếu không hoạt động.
Mức độ chắc chắn: Đã xác nhận 100%.
[BUG-10] Tìm kiếm từ khóa tiếng Trung (hoặc không có kết quả trên site) trong search.js và lọc quảng cáo còn sót trong chap.js
Mức độ: MEDIUM
File & dòng:
search.js
chap.js
Mô tả:
Khi tìm từ khóa tiếng Trung ("测试"), server www.truyensexvn.com/tim-truyen?q=%E6%B5%8B%E8%AF%95&sort=new trả về 20+ truyện tiếng Việt của trang chủ/danh sách mặc định (khác với "xyznotfound999999" vốn trả rỗng). Điều này là hành vi của backend website nguồn (lọc ký tự non-Latin thành truy vấn rỗng hoặc fallback), nhưng extension không phát hiện nên hiển thị kết quả sai lệch.
Trong chap.js, danh sách từ khóa lọc quảng cáo Telegram bị hardcode theo tên bot cũ (@spacepacer, @vantucacofficialbot, @darkjr09, @bantruyen_bot). Thực tế kiểm thử chương 1 của con-duong-cuckold vẫn còn sót dòng quảng cáo: <p>Truyện đã full. Bác nào cần đọc trước liên hệ telegram @Alohaxxxx</p>.
chap.js không trả về tham số thứ hai (title) trong Response.success(cleanHtml) (xem extension-api.md dòng 1106), và giữ lại <p>&nbsp;</p> (dòng 60 regex /<p>\s*<\/p>/g không khớp &nbsp; / \u00a0).
Bằng chứng:
vbook.js test truyensexvn1 search.js "测试" "" → trả về Cứ làm bất cứ điều gì với cơ thể của mẹ, địt hai chị hàng xóm có chồng, ...
vbook.js test truyensexvn1 chap.js "https://www.truyensexvn.com/truyen-sex/con-duong-cuckold/phan-1" → cuối output có <p>&nbsp;</p>\n<p>Truyện đã full. Bác nào cần đọc trước liên hệ telegram @Alohaxxxx</p> \n<br>.
Điều kiện tái hiện: Tìm từ khóa tiếng Trung trên search.js; đọc các truyện có chèn quảng cáo Telegram mới ở cuối chương.
Ảnh hưởng: Kết quả tìm kiếm tiếng Trung gây hiểu nhầm; nội dung chương còn dính quảng cáo và khoảng trắng thừa cuối bài.
Hướng sửa: Với chap.js, dùng pattern tổng quát hơn ở các đoạn đầu/cuối (ví dụ match telegram / tele\b / ib tele / @[a-z0-9_]{4,} kết hợp ngữ cảnh full|mua|đọc trước|liên hệ|shop) và lọc <p>(\s|&nbsp;|\u00a0)*<\/p>; cân nhắc trả thêm tên phần ở data2. Ghi nhận rõ hành vi tìm tiếng Trung là giới hạn phía website nguồn.
Mức độ chắc chắn: Đã xác nhận 100%.
[BUG-11] metadata.regexp và plugin.json chưa tối ưu theo chuẩn VBook hiện tại
Mức độ: LOW
File & dòng: plugin.json
Mô tả:
regexp: "https?://(www\\.)?truyensexvn\\.com/.*" không cho https?:// tùy chọn (nếu dán URL không có scheme sẽ không match theo extension-api.md dòng 120–123), đồng thời .* quá rộng khiến các URL trang chủ /, /the-loai/..., /tim-truyen cũng bị route nhầm vào detail.js.
Dùng các trường legacy: "locale": "vi_VN" (chuẩn hiện tại khuyến nghị "vi"), "language": "javascript" (bị bỏ qua), "tag": "nsfw" (chuẩn mới là "nsfw": true).
Để sẵn plugin.zip ngay bên trong thư mục extension truyensexvn1/ (có thể bị đóng gói lồng nếu nén thủ công cả thư mục) và còn thư mục truyensexvn/ phiên bản 2 trùng lặp trong repo.
Bằng chứng: Đối chiếu plugin.json với extension-api.md và git status --short.
Điều kiện tái hiện: Chia sẻ URL dạng www.truyensexvn.com/truyen-sex/... không có https://, hoặc chia sẻ URL thể loại vào VBook.
Ảnh hưởng: Không tự mở được link thiếu scheme; link chuyên mục bị mở nhầm thành trang chi tiết truyện.
Hướng sửa: Đổi regexp thành "(https?://)?(www\\.)?truyensexvn\\.com/truyen-sex/.+", cập nhật "locale": "vi", "nsfw": true, xóa trường thừa "language", và chuyển/xóa plugin.zip trước khi đóng gói phát hành.
Mức độ chắc chắn: Đã xác nhận 100%.
[BUG-12] Thiếu normalizeUrl xử lý trailing slash, domain đổi/http và kiểm chứng JS runtime trên iOS/Android cũ
Mức độ: LOW / INFO (Rủi ro tương thích chưa kiểm chứng đầy đủ trên iOS)
File & dòng: Toàn bộ truyensexvn1/src/*.js
Mô tả:
Theo runtime.md dòng 18 và 52: VBook app thực tế cắt trailing / trước khi truyền url vào detail/toc/chap, và mỗi script nhận URL cần có normalizeUrl dùng DOMAIN/BASE_URL để xử lý khi người dùng đổi mirror domain hoặc link http:// → https://. Hiện tại không file nào có normalizeUrl.
Các script dùng cú pháp ES6 const/let, .includes(), .endsWith(). Trên thiết bị Android RMX3611 thực tế không bị lỗi, nhưng runtime.md dòng 23 cảnh báo Rhino cũ hơn hoặc một số cấu hình bridge có giới hạn ES6; đồng thời chưa kiểm chứng được trên vBook iOS (JSCore trả undefined khi native bridge lỗi, xem extension-api.md dòng 1614–1616).
Trên trang chủ và thể loại của truyensexvn.com, server có lặp item giữa trang 1 và trang 2 (đã quan sát ở test gen.js trang 1 và trang 2 trang chủ: truyện "Bố thích phụ nữ ngực to..." xuất hiện ở cuối trang 1 và đầu trang 2) — đây là hành vi phân trang phía server nguồn, VBook tự khử trùng theo link.
Mức độ chắc chắn: Vấn đề thiếu normalizeUrl đã xác nhận trong mã nguồn; hành vi trên iOS và vBook bản cũ là chưa thể kiểm chứng do thiếu thiết bị iOS.
D. Khả năng tương thích
VBook mục tiêu (extension-api.md hiện hành & thiết bị Android RMX3611):
Cấu trúc gói và tên hàm execute(...) của home.js, genre.js, gen.js, search.js, detail.js, toc.js, chap.js tương thích với cơ chế gọi của VBook.
Kết quả kiểm thử thực tế trên RMX3611 cho thấy runtime Rhino hiện tại của máy chạy được const/let, String.prototype.includes, String.prototype.endsWith.
Không tương thích / sai hợp đồng API tại:
LocalStorage.get(...) (không tồn tại trong API; phải dùng hằng tĩnh DOMAIN/PROXY_URL hoặc localStorage.getItem / localConfig.getItem).
res.status() trong config.js (phải là thuộc tính res.status).
data2: null trong gen.js (hợp đồng yêu cầu chuỗi "" để kết thúc phân trang).
Kiểm tra phần tử jsoup bằng if (el) sau .first() (luôn true).
Chưa thể kiểm chứng: Hoạt động trên vBook iOS và các phiên bản vBook cũ hơn chưa được kiểm thử do môi trường chỉ có thiết bị Android RMX3611.
E. Hiệu năng và bảo mật
Hiệu năng & độ ổn định
Đã xác nhận:
gen.js và search.js gây vòng lặp request vô hạn khi cuộn qua trang cuối hoặc khi tìm kiếm rỗng (data2 không bao giờ về "").
gen.js, detail.js, toc.js luôn đi vòng qua Cloudflare Worker vbook-proxy.ktluu729.workers.dev ở lượt thử đầu tiên thay vì tải thẳng trước; khi gặp lỗi ở chap.js/config.js lại thử tiếp corsproxy.io (403) và allorigins.win (timeout), làm tăng mạnh độ trễ chờ timeout.
toc.js xử lý tốt truyện dài tới 500 phần (vuong-truong-sinh-quyen-8, trả về 500 mục trong 1 request, không cần page.js).
Các chỉ số thời gian phản hồi trung bình trên mạng yếu hoặc RAM trên Android cấu hình thấp chưa đo benchmark vì không có công cụ profiling trên thiết bị.
Bảo mật & quyền riêng tư
Đã xác nhận:
Rò rỉ lịch sử đọc/truy vấn: Mọi URL đọc truyện và danh mục trong gen.js, detail.js, toc.js mặc định được gửi kèm sang worker bên thứ ba vbook-proxy.ktluu729.workers.dev.
Không xác thực PROXY_URL/proxy nhập tay: Trong gen.js/detail.js/toc.js/chap.js, nếu đọc được giá trị proxy tùy chỉnh, code ghép chuỗi trực tiếp vào fetch(cf + encodeURIComponent(url)) mà không kiểm tra scheme https:///http://.
HTML đầu ra chap.js: chap.js đã xóa script, style, iframe, form, button, input, nhưng nếu nội dung chương từ server chứa thẻ HTML có event handler inline (vd onerror=... trên thẻ còn lại) hoặc link ngoài khác ngoài t.me/facebook/alaphoid, code chưa strip thuộc tính sự kiện (mức rủi ro phụ thuộc vào WebView/Text renderer của VBook — chưa kiểm chứng renderer có thực thi JS trong chapter novel hay không).
Không phát hiện token, API key bí mật hay dependency ngoài (không có node_modules).
F. Đánh giá khả năng phát hành

Trạng thái đề xuất: CẦN SỬA TRƯỚC KHI PHÁT HÀNH.

Lý do:

Lỗi phân trang vô hạn ở cả search.js và gen.js là lỗi nghiêm trọng trực tiếp làm hỏng trải nghiệm duyệt/tìm kiếm và gây spam request.
3/5 tab trang chủ đang trỏ sai URL nên không hiển thị đúng nội dung phân loại.
Cấu hình DOMAIN và PROXY_URL trong plugin.json hoàn toàn bị bỏ qua vì gọi nhầm API LocalStorage, khiến người dùng không thể đổi domain/proxy khi cần.
Ảnh bìa ở tìm kiếm và chi tiết bị hỏng (0 byte), mô tả chi tiết hiển thị sai ("Chương 1"), và URL lỗi không báo lỗi mà trả dữ liệu giả/rỗng.
Cần tách hoặc dọn truyensexvn/ (v2) vs truyensexvn1/ (v3), loại bỏ plugin.zip khỏi thư mục nguồn trước khi đóng gói, và kiểm tra lại đường dẫn/tên thư mục khi đăng ký vào plugin.json gốc (hiện chưa có entry nên URL GitHub Raw cũng chưa tồn tại).
G. Kế hoạch khắc phục (Theo thứ tự ưu tiên & phụ thuộc kỹ thuật)
Bước 1 — Hợp nhất lớp mạng & cấu hình (config.js + plugin.json) [Phụ thuộc nền tảng]:
Sửa plugin.json: chuẩn hóa regexp, locale: "vi", nsfw: true, bỏ language.
Viết lại config.js làm thư viện dùng chung duy nhất: khởi tạo BASE_URL fallback rồi override từ hằng tĩnh DOMAIN; dùng hằng tĩnh PROXY_URL; sửa res.status() → res.status; ưu tiên tải trực tiếp (timeout hợp lý) trước khi dùng PROXY_URL do người dùng cấu hình (hoặc worker dự phòng nếu được phép), bỏ proxy công cộng chết (corsproxy.io, allorigins.win); thêm normalizeUrl(url) dùng chung.
Bước 2 — Sửa toàn bộ selector .first() và phân trang (gen.js, search.js):
Nạp load('config.js') ở cả gen.js và search.js, thay fetch(...) trực tiếp ở search.js bằng httpGet(...).
Thay toàn bộ if (el) / el ? ... : ... sau .first() bằng .size() > 0 / !el.isEmpty().
Sửa logic trang kế tiếp ở gen.js và search.js theo selector phân trang thật (ul.pagination a[rel='next'] và bookList.length > 0), trả "" khi hết trang.
Đổi cover trong search.js sang ảnh hợp lệ (đồng bộ với gen.js hoặc /images/favicon.ico).
Bước 3 — Sửa đường dẫn trang chủ (home.js):
Cập nhật 3 URL sai thành /the-loai/truyen-sex-dai-tap, /the-loai/truyen-sex-ngan, /top/luot-xem (dùng BASE_URL từ config.js).
Bước 4 — Sửa lấy chi tiết, phát hiện trang 404 và lọc chương (detail.js, toc.js, chap.js):
Nạp load('config.js') ở cả 3 file, chuẩn hóa URL bằng normalizeUrl.
Kiểm tra dấu hiệu trang truyện thật (tránh server trả trang chủ 200 OK cho URL chết); nếu không phải trang truyện thì trả Response.error(...) ở detail.js, toc.js, chap.js.
Sửa detail.js lấy mô tả thực tế (bỏ qua dòng "Chương 1" hoặc ghép vài đoạn mở đầu) và cover hợp lệ (/images/favicon.ico hoặc ui-avatars.com).
Nâng cấp bộ lọc quảng cáo Telegram và dọn <p>&nbsp;</p> ở chap.js, đồng thời trả kèm tên phần ở data2.
Bước 5 — Kiểm thử lại & chuẩn bị phát hành:
Chạy lại vbook.js test cho toàn bộ script (kể cả trang cuối, từ khóa rỗng, URL 404, truyện 1 phần & nhiều phần).
Xóa plugin.zip cũ trong thư mục nguồn, build bằng vbook.js build, giải nén kiểm tra lại cấu trúc ZIP, cài thử trên thiết bị bằng vbook.js install, và bổ sung kiểm thử trên iOS nếu phát hành đa nền tảng.
H. Kết luận

Dựa trên mã nguồn thực tế trong truyensexvn1/ và kết quả kiểm thử trực tiếp trên thiết bị VBook (RMX3611) cùng HTML thực tế từ www.truyensexvn.com, extension hiện chạy được luồng đọc cơ bản cho các liên kết hợp lệ nhưng không đạt chất lượng phát hành. 4 lỗi mức CRITICAL/HIGH (vòng lặp phân trang vô hạn ở search.js & gen.js, 3/5 tab home.js sai URL, LocalStorage sai API làm vô hiệu hóa cài đặt DOMAIN/PROXY_URL, và lạm dụng .first() gây dead fallback) cùng các vấn đề về ảnh bìa 0 byte, không bắt được trang 404 bị redirect và gửi mặc định toàn bộ traffic qua Cloudflare Worker bên thứ ba cần được xử lý dứt điểm trước khi build và phân phối.

(Thông tin còn thiếu để kết luận toàn diện 100%: chưa có môi trường vBook iOS và chưa có dữ liệu đo hiệu năng/RAM trên máy Android cấu hình thấp, cũng như chưa kiểm chứng URL phân phối công khai vì extension chưa được đăng ký trong plugin.json gốc.)