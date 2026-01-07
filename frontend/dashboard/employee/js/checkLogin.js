function checkLogin(pageType = "public") {
  $.ajax({
    url: "http://127.0.0.1:5000/auth/isLoggedIn",
    method: "POST",
    xhrFields: { withCredentials: true },
    crossDomain: true,
    success: function (res) {
      if (pageType === "private") {
        if (!res.success) {
          // Not logged in -> redirect to login
          window.location.href = "http://127.0.0.1:5500/frontend/auth/login.html";
        }
      } else {
        if (res.success && res.role == "employee") {
          // Already logged in -> redirect to dashboard
          window.location.href = "http://127.0.0.1:5500/frontend/dashboard/employee";
        }
      }
    },
    error: function () {

      if (pageType === "private") {
        window.location.href = "http://127.0.0.1:5500/frontend/auth/login.html";
      }
    }
  });
}