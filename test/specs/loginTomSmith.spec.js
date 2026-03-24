// Link page Login (loginTomSmith.page.js) với spec này
const LoginPage = require("../pages/loginTomSmith.page");

// Body
describe("Demo Login", () => {
  it("Login", async () => {
    browser.url("https://the-internet.herokuapp.com/login");

    await LoginPage.login("tomsmith", "SuperSecretPassword!");

    await LoginPage.checkMessage("You logged into a secure area!");
  });
});
