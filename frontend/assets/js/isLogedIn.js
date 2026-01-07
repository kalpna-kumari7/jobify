//Check user login status
$.ajax({
  url: "http://127.0.0.1:5000/auth/isLoggedIn",
  method: "POST",
  xhrFields: { withCredentials: true },
  crossDomain: true,
  success: function (response) {
    $(".nav-btn").html(
      `
              Welcome <a href="${response.redirectTo}" class="fw-bold text-lg text-primary text-decoration-none mx-2 text-capitalize"> ${response.username}</a>
  
         `
    );
  },
});
