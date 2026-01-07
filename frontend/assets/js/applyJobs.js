$(document).on("click", "#apply-btn", function () {
  const jobId = $(this).data("id");
  $.ajax({
    url: "http://127.0.0.1:5000/jobs/new-apply",
    method: "POST",
    xhrFields: { withCredentials: true },
    crossDomain: true,
    data: { job_id: jobId },
    success: function (response) {
      // ✅ Check response success
      if (response.success) {
        Toastify({
          text: response.message || "Applied successfully!",
          duration: 3000,
          gravity: "top",
          position: "right",
          close: true,
          style: {
            background: "linear-gradient(to right, #00b09b, #96c93d)",
          },
        }).showToast();
      } else {
        Toastify({
          text: response.message || "Something went wrong!",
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
    error: function (xhr) {
      // try to extract server message
      let serverMessage = "Something went wrong!";
      try {
        if (xhr.responseJSON && xhr.responseJSON.message) {
          serverMessage = xhr.responseJSON.message;
        } else if (xhr.responseText) {
          // fallback: if backend sent plain text
          serverMessage = xhr.responseText;
        }
      } catch (err) {
        console.error("Error parsing response:", err);
      }

      // check HTTP status
      if (xhr.status === 401 || xhr.status === 403) {
        Toastify({
          text: "Please login to apply for this job.",
          duration: 3000,
          gravity: "top",
          position: "right",
          close: true,
          style: {
            background: "linear-gradient(to right, #ff5f6d, #ffc371)",
          },
        }).showToast();
      } else {
        Toastify({
          text: serverMessage || "Server error — please try again later.",
          duration: 3000,
          gravity: "top",
          position: "right",
          close: true,
          style: {
            background: "linear-gradient(to right, #ff5f6d, #ffc371)",
          },
        }).showToast();
      }

      // optional debug log
      // console.warn("AJAX Error:", xhr.status, serverMessage);
    },
  });
});
