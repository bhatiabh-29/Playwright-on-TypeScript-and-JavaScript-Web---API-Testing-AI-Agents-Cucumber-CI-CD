class LoginPage {
  constructor(page) {
    this.page = page;
    this.userEmail = page.getByPlaceholder("email@example.com");
    this.userPassword = page.getByPlaceholder("enter your passsword");
    this.signInBtn = page.getByRole("button", { name: "Login" });
  }

  async goToLoginPage() {
    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  }

  async validLogin({ userEmail, userPassword }) {
    await this.userEmail.fill(userEmail);
    await this.userPassword.fill(userPassword);
    await this.signInBtn.click();
    //wait for the page to load completely
    await this.page.waitForLoadState("networkidle");
  }
}

module.exports = { LoginPage };
