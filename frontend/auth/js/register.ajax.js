$(document).ready(function () {
  const BASE_URL = window.location.origin;

  // Check if user is already logged in
  $.ajax({
    url: "http://127.0.0.1:5000/auth/isLoggedIn",
    method: "POST",
    xhrFields: { withCredentials: true },
    crossDomain: true,
    success: function (res) {
      if (res.success) {
        // Already logged in → redirect to jobs page
        console.log(res.role);

        if (res.role === "employee") {
          window.location.href = `${BASE_URL}/frontend/index.html`;
        } else if (res.role === "employer") {
          window.location.href = `${BASE_URL}/frontend${res.redirectTo}`;
        }
      } else {
        window.location.href = `${BASE_URL}/auth/login.html`;
      }
    },
  });

  const submitBtn = $(".btn-submit");

  $("#RegisterForm").submit(function (e) {
    e.preventDefault();

    const name = $("#name").val().trim();
    const username = $("#username").val().trim();
    const email = $("#email").val().trim();
    const password = $("#password").val().trim();
    const confirmPassword = $("#confirmPassword").val().trim();
    const role = $("#role").val().trim();

    //Validation
    if (!name || !username || !email || !password || !confirmPassword || !role) {
      Toastify({
        text: "All fields are required!",
        backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        duration: 3000,
      }).showToast();
      return;
    }

    if (password !== confirmPassword) {
      Toastify({
        text: "Passwords do not match!",
        backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        duration: 3000,
      }).showToast();
      return;
    }

    submitBtn.prop("disabled", true).text("Please wait...");

    $.ajax({
      url: "http://127.0.0.1:5000/auth/register",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify({ name, username, email, password, role }),
      xhrFields: { withCredentials: true },
      crossDomain: true,
      success: function (res) {
        submitBtn.prop("disabled", false).text("Register");

        if (res.success) {
          Toastify({
            text: res.message || "Registered successfully!",
            backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",
            duration: 3000,
          }).showToast();
          setTimeout(() => {
            window.location.href = `${BASE_URL}/frontend/auth/login.html`;
          }, 1500);
        } else {
          Toastify({
            text: res.message || "Registration failed!",
            backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
            duration: 3000,
          }).showToast();
        }
      },
      error: function (jqXHR) {
        submitBtn.prop("disabled", false).text("Register");
        let message = "Something went wrong!";
        try {
          const res = JSON.parse(jqXHR.responseText);
          message = res.message || message;
        } catch (e) {}

        Toastify({
          text: message,
          backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
          duration: 3000,
        }).showToast();
      },
    });
  });
});
