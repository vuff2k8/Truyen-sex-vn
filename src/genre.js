load('config.js');

function execute() {
    return Response.success([
        { title: "🔞 Truyện Teen (Chuẩn)", input: BASE_URL + "/the-loai/truyen-teen", script: "gen.js" },
        { title: "Học Sinh - Cấp 3", input: BASE_URL + "/the-loai/truyen-sex-hoc-sinh", script: "gen.js" },
        { title: "Phá Trinh", input: BASE_URL + "/the-loai/truyen-sex-pha-trinh", script: "gen.js" },
        { title: "Tâm Sự Bạn Đọc", input: BASE_URL + "/the-loai/tam-su-ban-doc", script: "gen.js" },
        { title: "Truyện Sex Dài Tập", input: BASE_URL + "/the-loai/truyen-sex-dai-tap", script: "gen.js" },
        { title: "Truyện Sex Ngắn", input: BASE_URL + "/the-loai/truyen-sex-ngan", script: "gen.js" },
        { title: "Loạn Luân", input: BASE_URL + "/the-loai/loan-luan", script: "gen.js" },
        { title: "Vụng Trộm - Ngoại Tình", input: BASE_URL + "/the-loai/vung-trom", script: "gen.js" },
        { title: "Bạo Dâm - BDSM", input: BASE_URL + "/the-loai/bao-dam", script: "gen.js" },
        { title: "Máy Bay Bà Già", input: BASE_URL + "/the-loai/may-bay", script: "gen.js" },
        { title: "Công Sở Văn Phòng", input: BASE_URL + "/the-loai/van-phong", script: "gen.js" }
    ]);
}