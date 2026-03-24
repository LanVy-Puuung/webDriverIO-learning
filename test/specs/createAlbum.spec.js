// Link page pages/createAlbum.page.js
const CreateAlbumPage = require("../pages/createAlbum.page");

// Body
describe("Create Album", () => {
  it("tests Create Album", async () => {
    //// MỞ URL LOGIN TRANG QUANLY
    await browser.setWindowSize(790, 910);
    // Mở trang login quanly
    await browser.url("https://quanly.xms.vn/auth/login?lang=vi");
    // Đợi chuyển hướng hoàn toàn sang URL login
    await expect(browser).toHaveUrl("https://quanly.xms.vn/auth/login?lang=vi");

    //// LOGIN
    await CreateAlbumPage.login("ncttest1", "123456");

    //// TẠO NEW ALBUM
    await CreateAlbumPage.createNewAlbum();
  });
});
