class CreateAlbumPage {
  //// THAM SỐ
  // Tham số của hàm login()
  get usernameTextbox() {
    return $("aria/Tên đăng nhập");
  }

  get passwordTextbox() {
    return $("aria/Mật khẩu quản trị");
  }

  get loginButton() {
    return $("div button");
  }

  // Tham số của hàm createNewAlbum()
  get addNewButton() {
    return $("li.active > ul > li:nth-of-type(2) > a");
  }

  get dropDownButton() {
    return $("aria/ ");
  }

  get dropDownSelector() {
    return $('//a[.//span[contains(text(),"[INST] PIANO NHẸ NHÀNG")]]');
  }

  get saveButton() {
    return $("div.box-footer > button");
  }

  get successSaveToast() {
    return $('//div[contains(text(),"Lưu thành công")]');
  }

  get closeButton() {
    return $('//button[contains(text(),"Đóng")]');
  }

  get saveButton() {
    return $("div.box-footer > button");
  }

  //// HÀM
  // Hàm login()
  async login(username, password) {
    await this.usernameTextbox.doubleClick();
    await this.usernameTextbox.setValue(username);
    await this.passwordTextbox.doubleClick();
    await this.passwordTextbox.setValue(password);
    await this.loginButton.click();
  }

  // Hàm createNewAlbum() - Tạo new Album
  async createNewAlbum() {
    // Đợi thấy nút Thêm mới
    await this.addNewButton.waitForDisplayed({
      timeout: 30000,
    });
    // Click nút Thêm mới
    await this.addNewButton.click();

    // Đợi thấy nút "v" của Dropdown
    await this.dropDownButton.waitForDisplayed({ timeout: 30000 });
    // Click nút "v" của Dropdown
    await this.dropDownButton.click();
    // Click chọn 1 selector của Dropdown
    await this.dropDownSelector.click();
    // Click nút Lưu
    await this.saveButton.click();
    // Đợi toast Lưu thành công.
    await this.successSaveToast.waitForDisplayed({
      timeout: 30000,
    });
    // Click nút Đóng
    await this.closeButton.click();

    // Đợi nút Thêm mới
    await this.addNewButton.waitForDisplayed({
      timeout: 30000,
    });
  }
}
module.exports = new CreateAlbumPage();
