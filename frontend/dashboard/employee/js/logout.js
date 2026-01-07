$(document).on("click", "#logout-btn", function (e) {

  e.preventDefault();

   // Optional: confirmation popup
    if (!confirm("Are you sure you want to logout?")) return;

  $.ajax({
    url: "http://127.0.0.1:5000/auth/logout",
    method: "DELETE",
    xhrFields: { withCredentials: true },
    crossDomain: true,
    success: function (response) {

      // / Clear specific keys
      localStorage.removeItem("userProfileImage");
      localStorage.removeItem("username");
      
      // Show success or error message using Toastify
      window.location.href="../../index.html";

      Toastify({
        text: response.message,
        duration: 3000,
        gravity: "top",
        position: "right",
        stopOnFocus: true,
        close: true,
        style: {
          background: response.success
            ? "linear-gradient(to right, #00b09b, #96c93d)" // green for success
            : "linear-gradient(to right, #ff5f6d, #ffc371)", // red/orange for error
        },
      }).showToast();

    },
    error: function (xhr) {
      console.log(" AJAX Error:", xhr);

      // Default message
      let message = "Something went wrong. Please try again.";

      //server sent a JSON message,
      if (xhr.responseText) {
        try {
          const res = JSON.parse(xhr.responseText);
          if (res.message) message = res.message;
        } catch {
          message = xhr.responseText; //  not JSON, show  text
        }
      }

      // Show Toastify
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
