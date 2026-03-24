describe("Create Album", () => {
  it("tests Create Album", async () => {
    await browser.setWindowSize(790, 910);
    // Direct đến trang login quanly
    await browser.url("https://quanly.xms.vn/auth/login?lang=vi");
    // Đợi chuyển hướng hoàn toàn sang URL login
    await expect(browser).toHaveUrl("https://quanly.xms.vn/auth/login?lang=vi");
    // Fill thông tin
    await browser.$("aria/Tên đăng nhập").doubleClick();
    await browser.$("aria/Tên đăng nhập").setValue("ncttest1");
    await browser.$("aria/Mật khẩu quản trị").doubleClick();
    await browser.$("aria/Mật khẩu quản trị").setValue("123456");
    // Click nút đăng nhập
    await browser.$("div button").click();

    // Đợi chuyển hướng hoàn toàn sang URL Album list
    // await expect(browser).toHaveUrl("https://quanly.xms.vn/album/list", {
    //   timeout: 30000,
    // });

    // Đợi thấy nút Thêm mới
    await $("li.active > ul > li:nth-of-type(2) > a").waitForDisplayed({
      timeout: 30000,
    });
    // Click nút Thêm mới
    await browser.$("li.active > ul > li:nth-of-type(2) > a").click();

    // Đợi chuyển hướng hoàn toàn sang URL Thêm mới Album
    // await expect(browser).toHaveUrl("https://quanly.xms.vn/album/create");

    // Đợi thấy nút "v" của Dropdown
    await $("aria/ ").waitForDisplayed({ timeout: 30000 });
    // Click nút "v" của Dropdown
    await browser.$("aria/ ").click();
    // Click chọn 1 selector của Dropdown
    await browser
      .$('//a[.//span[contains(text(),"[INST] PIANO NHẸ NHÀNG")]]')
      .click();
    // Click nút Lưu
    await browser.$("div.box-footer > button").click();
    // Đợi toast Lưu thành công.
    await $('//div[contains(text(),"Lưu thành công")]').waitForDisplayed({
      timeout: 30000,
    });
    // Click nút Đóng
    await browser.$('//button[contains(text(),"Đóng")]').click();

    // Đợi chuyển hướng hoàn toàn sang URL Album list
    // await expect(browser).toHaveUrl("https://quanly.xms.vn/album/list");

    // Đợi nút Thêm mới
    await $("li.active > ul > li:nth-of-type(2) > a").waitForDisplayed({
      timeout: 30000,
    });
  });
});
