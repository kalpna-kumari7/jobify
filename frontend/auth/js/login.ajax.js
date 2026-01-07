$(document).ready(function () {
  const BASE_URL = window.location.origin;

  const submitBtn = $(".btn-submit");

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
          window.location.href = `${BASE_URL}/frontend/${res.redirectTo}`;
        }
      } else {
        window.location.href = `${BASE_URL}/auth/login.html`;
      }
    },
  });

  //  Handle login form submit
  $("#LoginForm").submit(function (e) {
    e.preventDefault();

    const login_id = $("#login_id").val().trim();
    const password = $("#password").val().trim();

    if (!login_id || !password) {
      Toastify({
        text: "All fields are required!",
        duration: 3000,
        gravity: "top",
        position: "right",
        close: true,
        style: {
          background: "linear-gradient(to right, #ff5f6d, #ffc371)",
        },
      }).showToast();
      return;
    }

    submitBtn.prop("disabled", true).text("Please wait...");

    $.ajax({
      url: "http://127.0.0.1:5000/auth/login",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify({ login_id, password }),
      xhrFields: { withCredentials: true },
      crossDomain: true,
      success: function (res) {
        submitBtn.prop("disabled", false).text("Login");

        if (res.success) {
          Toastify({
            text: res.message || "Login successful!",
            duration: 3000,
            gravity: "top",
            position: "right",
            close: true,
            style: {
              background: "linear-gradient(to right, #00b09b, #96c93d)",
            },
          }).showToast();

          $("#LoginForm")[0].reset();

          if (res.success) {

            if (res.role === "employee") {
              setTimeout(() => {
                window.location.href = `${BASE_URL}/frontend/index.html`;
              }, 1000);
            } else if (res.role === "employer") {
              window.location.href = `${BASE_URL}/frontend${res.redirect}`;
            }
          } else {
            window.location.href = `${BASE_URL}/auth/login.html`;
          }

        } else {
          Toastify({
            text: res.message || "Invalid credentials!",
            duration: 3000,
            gravity: "top",
            position: "right",
            close: true,
            style: {
              background: "linear-gradient(to right, #ff5f6d, #ffc371)",
            },
          }).showToast();
        }
      },
      error: function (jqXHR) {
        submitBtn.prop("disabled", false).text("Login");

        let message = "Something went wrong!";
        try {
          const res = JSON.parse(jqXHR.responseText);
          if (res.message) message = res.message;
        } catch {}

        Toastify({
          text: message,
          duration: 3000,
          gravity: "top",
          position: "right",
          close: true,
          style: {
            background: "linear-gradient(to right, #ff5f6d, #ffc371)",
          },
        }).showToast();
      },
    });
  });
});
