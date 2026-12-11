load('config.js');

function execute() {
    return Response.success([
        { title: "Mới Cập Nhật", input: BASE_URL + "/", script: "gen.js" },
        { title: "Truyện Teen", input: BASE_URL + "/the-loai/truyen-teen", script: "gen.js" },
        { title: "Dài Tập", input: BASE_URL + "/the-loai/truyen-sex-dai-tap", script: "gen.js" },
        { title: "Truyện Ngắn", input: BASE_URL + "/the-loai/truyen-sex-ngan", script: "gen.js" },
        { title: "Top Lượt Xem", input: BASE_URL + "/top/luot-xem", script: "gen.js" }
    ]);
}