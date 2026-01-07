document.addEventListener("DOMContentLoaded", function () {
  // get jobs 
  $.ajax({
    url: `http://127.0.0.1:5000/jobs/job-by-employer`,
    method: "GET",
    xhrFields: { withCredentials: true },
    crossDomain: true,
    success: function (res) {
      const total_jobs = res.data.length || 0;
      console.log(total_jobs);
      $("#total-jobs").text(`0${total_jobs}`);

      //  total open jobs
      const openJobs = res.data.filter((job) => job.job_status === "open");
      const total_open_jobs = openJobs.length || 0;
      $("#open-jobs").text(`0${total_open_jobs}`);


        //  total close jobs
      const closeJobs = res.data.filter((job) => job.job_status === "close");
      const total_close_jobs = closeJobs.length || 0;
      $("#closed-jobs").text(`0${total_close_jobs}`);
      
    },
    error: function () {
      
    },
  });

  
  // total applicants 
  $.ajax({
    url: "http://127.0.0.1:5000/jobs/applications/",
    method: "GET",
    xhrFields: { withCredentials: true },
    success: function (res) {
      const total_applicant = res.data.data.length || 0;
      $("#total_applicant").text(`0${total_applicant}`);
    }
  });
  

  // get employer profile

    $.ajax({
    url: "http://127.0.0.1:5000/account",
    method: "GET",
    xhrFields: { withCredentials: true },
      success: function (res) {
        $("#employer_name").text(`${res.data.name}`)
        $("#header-employer-name").text(`${res.data.name}`)
        
    }
  });

  
  

});
