class AuthenticationService {
  registerSuccessfulLoginBusiness(username) {
    sessionStorage.setItem("authenticatedUser", username);
    sessionStorage.setItem("role", "business");
    console.log("Successful login");
  }

  registerSuccessfulLoginUser(username) {
    sessionStorage.setItem("authenticatedUser", username);
    sessionStorage.setItem("role", "user");
    console.log("Successful login");
  }

  registerSuccessfulLoginAdmin(username) {
    sessionStorage.setItem("authenticatedUser", username);
    sessionStorage.setItem("role", "admin");
    console.log("Successful admin login");
  }

  logout() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.reload(false);
  }

  isUserLoggedIn() {
    return sessionStorage.getItem("role") === "user";
  }

  isBusinessLoggedIn() {
    return sessionStorage.getItem("role") === "business";
  }

  isAdminLoggedIn() {
    return sessionStorage.getItem("role") === "admin";
  }

  getLoggedInUser() {
    return sessionStorage.getItem("authenticatedUser") || "";
  }

  setUpToken(jwtToken) {
    localStorage.setItem("token", jwtToken);
  }
}

export default new AuthenticationService();
