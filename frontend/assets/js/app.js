document.addEventListener("DOMContentLoaded", function () {
  let allJobs = []; // global variable

  /**
   * ?=============================================
   *! Load all jobs once
   * ?===============================================
   */
  $.ajax({
    url: "http://127.0.0.1:5000/jobs",
    type: "GET",
    xhrFields: { withCredentials: true },
    crossDomain: true,
    success: function (response) {
      if (response.success && Array.isArray(response.data) && response.data.length > 0) {
        allJobs = response.data; // store for client-side filtering
        $("#total_job_opening").text(allJobs.length); // show total jobs
        // Generate dynamic filter options calling populateFilters function
        populateFilters(allJobs);
        // Generate dynamic job card calling renderJobCards function
        renderJobCards(allJobs);

        // 🔥 Auto-select first job and show detail
        if (allJobs.length > 0) {
          const firstCard = document.querySelector(".job-card");
          if (firstCard) {
            firstCard.classList.add("active");
            showJobDetail(allJobs[0], firstCard);
          }
        }
      } else {
        jobListContainer.html(`
            <div class="text-center text-gray-500 py-8">
              <i data-lucide="info" class="w-5 h-5 inline-block"></i>
              <p>No jobs found.</p>
            </div>
          `);
      }
    },
    error: function () {
      Toastify({
        text: "Server error. Please try again later.",
        duration: 3000,
        gravity: "bottom",
        style: {
          background: "linear-gradient(to right, #ff5f6d, #ffc371)",
        },
      }).showToast();
    },
  });

  function renderJobCards(jobArray) {
    jobListContainer.innerHTML = "";
    document.getElementById("total_job_opening").textContent = jobArray.length;

    jobArray.forEach((job) => {
      const card = document.createElement("div");
      card.className = "list-group-item job-card mb-2 border border-1 p-3  rounded shadow-sm";
      card.innerHTML = `
          <div class="job-card border rounded p-3 bg-white text-dark " data-id="${job.job_id}">
      <div class="d-flex justify-content-between">
        <h5 class="fw-bold mb-1">${job.job_title}</h5>
        <span class="text-muted small">${job.work_mode}</span>
      </div>

      <div class="text-secondary small mb-2 fw-semibold">${job.company_name}</div>

      <div class="row g-1 mb-3 small">
        <div class="col-6">
          <i class="fa-solid fa-location-dot text-danger"></i> ${job.location}
        </div>
        <div class="col-6">
          <i class="fa-solid fa-indian-rupee-sign text-success"></i>
          ${job.min_salary} - ${job.max_salary} / ${job.salary_type}
        </div>
        <div class="col-6">
          <i class="fa-solid fa-briefcase text-warning"></i> ${job.job_type}
        </div>
        <div class="col-6">
          <i class="fa-solid fa-tag text-primary"></i> ${job.category}
        </div>
      </div>
    </div>
      `;
      card.addEventListener("click", () => showJobDetail(job, card));
      jobListContainer.appendChild(card);
    });
  }

  /***
   * ============================================================================
   * ! show job detail
   * ============================================================================
   */
  function showJobDetail(job, cardElement) {
    // highlight
    document.querySelectorAll(".job-card").forEach((c) => c.classList.remove("active"));
    cardElement.classList.add("active");

    // build content
    let detailHTML = `
    <div class="job-detail px-1 px-md-2">

  <!-- Header Section -->
  <div class="border-bottom pb-4 mb-4">
    <div class="d-flex justify-content-between align-items-start">

      <!-- Left -->
      <div>
        <h2 class="h4 fw-bold mb-1">${job.job_title}</h2>
        <p class="text-secondary fw-semibold mb-1">${job.company_name}</p>

        <p class="text-muted small mb-0">
          <i class="fa-solid fa-location-dot me-1"></i> ${job.location}
        </p>
      </div>

      <!-- Right Icons -->
      <div class="d-flex gap-2">
        <button class="btn btn-light rounded-circle p-2 shadow-sm">
          <i class="fa-regular fa-heart"></i>
        </button>
        <button class="btn btn-light rounded-circle p-2 shadow-sm">
          <i class="fa-solid fa-share-nodes"></i>
        </button>
      </div>

    </div>

    <!-- Tags Row -->
    <div class="d-flex flex-wrap gap-2 mt-3">

      <span class="badge rounded-pill bg-primary-subtle text-primary px-3 py-2 fw-semibold">
        <i class="fa-solid fa-location-arrow me-1"></i> ${job.work_mode}
      </span>

      <span class="badge rounded-pill bg-success-subtle text-success px-3 py-2 fw-semibold">
        <i class="fa-solid fa-indian-rupee-sign me-1"></i>
        ₹${job.min_salary} - ₹${job.max_salary} / ${job.salary_type}
      </span>

      <span class="badge rounded-pill bg-info-subtle text-info px-3 py-2 fw-semibold">
        <i class="fa-solid fa-briefcase me-1"></i> ${job.job_type}
      </span>

      <span class="badge rounded-pill bg-warning-subtle text-warning px-3 py-2 fw-semibold">
        <i class="fa-solid fa-tag me-1"></i> ${job.category}
      </span>

      <span class="badge rounded-pill bg-danger-subtle text-danger px-3 py-2 fw-semibold">
        <i class="fa-regular fa-calendar me-1"></i>
        Deadline: ${new Date(job.application_deadline).toLocaleDateString()}
      </span>

    </div>
  </div>

  <!-- Job Description -->
  <div class="mb-4">
    <h5 class="fw-semibold mb-2">Job Description</h5>
    <p class="text-muted">${job.job_description}</p>
  </div>

  <!-- Responsibilities -->
  <div class="mb-4">
    <h5 class="fw-semibold mb-2">Responsibilities</h5>
    <p class="text-muted">${job.responsibilities}</p>
  </div>

  <!-- About Company -->
  <div class="mb-4">
    <h5 class="fw-semibold mb-2">About Company</h5>
    <p class="text-muted">${job.company_description}</p>
  </div>

  <!-- 2 Column Layout -->
  <div class="row g-4">

    <!-- Left Column -->
    <div class="col-md-6">

      <h6 class="fw-semibold mb-2">Skills Required</h6>
      <div class="d-flex flex-wrap gap-2 mb-3">
        ${job.skills_required
          ?.split(",")
          .map(
            (skill) =>
              `<span class="badge rounded-pill bg-info-subtle text-info px-3 py-2 fw-semibold">${skill.trim()}</span>`
          )
          .join("")}
      </div>

      <h6 class="fw-semibold mb-1">Qualification & Experience</h6>
      <p class="text-muted mb-1">Qualification: <span class="fw-semibold">${
        job.qualification
      }</span></p>
      <p class="text-muted mb-0">Experience: <span class="fw-semibold">${
        job.experience_required
      } Years</span></p>

    </div>

    <!-- Right Column -->
    <div class="col-md-6">

      <h6 class="fw-semibold mb-2">Company Details</h6>
      <ul class="list-unstyled small text-muted mb-3">
        <li><i class="fa-solid fa-building me-2"></i> Industry: <span class="fw-semibold">${
          job.industry
        }</span></li>
        <li><i class="fa-solid fa-users me-2"></i> Size: <span class="fw-semibold">${
          job.company_size
        } Employees</span></li>
        <li><i class="fa-regular fa-calendar me-2"></i> Founded: <span class="fw-semibold">${
          job.founded_year
        }</span></li>
        <li><i class="fa-solid fa-map me-2"></i> HQ: <span class="fw-semibold">${
          job.headquarters
        }</span></li>
      </ul>

      <h6 class="fw-semibold mb-2">Contact</h6>
      <ul class="list-unstyled small text-muted">
        <li><i class="fa-regular fa-user me-2"></i> ${job.contact_person}</li>
        <li><i class="fa-regular fa-envelope me-2"></i> ${job.company_email}</li>
        <li><i class="fa-solid fa-phone me-2"></i> ${job.company_phone}</li>
        <li>
          <i class="fa-solid fa-globe me-2"></i>
          <a href="${job.website}" target="_blank" class="fw-semibold text-primary">${
      job.website
    }</a>
        </li>
      </ul>

    </div>

  </div>

  <!-- Apply Button -->
  <div class="text-center mt-4">
    <button class="btn btn-primary fw-bold px-4 py-2 shadow" data-id="${job.job_id}" id="apply-btn">
      Apply Now
    </button>
  </div>

</div>

    `;

    // Desktop view and model
    if (window.innerWidth >= 992) {
      document.getElementById("job-detail-content").innerHTML = detailHTML;
    } else {
      document.getElementById("job-detail-modal-content").innerHTML = detailHTML;
      new bootstrap.Modal(document.getElementById("jobDetailModal")).show();
    }
  }

  //   //=====================================
  //   //! filtering jobs
  //   //===================================

  function populateFilters(jobs) {
    const categorySet = new Set(jobs.map((j) => j.category));
    const workModeSet = new Set(jobs.map((j) => j.work_mode));
    const experienceSet = new Set(jobs.map((j) => j.experience_required));
    const salarySet = new Set(jobs.map((j) => parseInt(j.min_salary)));

    document.getElementById("filter-category").innerHTML =
      `<option value="">All Categories</option>` +
      [...categorySet].map((c) => `<option value="${c}">${c}</option>`).join("");

    document.getElementById("filter-workmode").innerHTML =
      `<option value="">All Work Modes</option>` +
      [...workModeSet].map((w) => `<option value="${w}">${w}</option>`).join("");

    document.getElementById("filter-experience").innerHTML =
      `<option value="">All Experience</option>` +
      [...experienceSet].map((e) => `<option value="${e}">${e} yrs</option>`).join("");

    document.getElementById("filter-salary").innerHTML =
      `<option value="">All Salaries</option>` +
      [...salarySet].map((s) => `<option value="${s}">₹${s}+ </option>`).join("");
  }

  function filterJobs() {
    const category = document.getElementById("filter-category").value;
    const workMode = document.getElementById("filter-workmode").value;
    const experience = document.getElementById("filter-experience").value;
    const salary = document.getElementById("filter-salary").value;
    const search = document.getElementById("search-input").value.toLowerCase();

    const filtered = allJobs.filter((j) => {
      const salaryMatch = !salary || parseInt(j.min_salary) >= parseInt(salary);

      return (
        (!category || j.category === category) &&
        (!workMode || j.work_mode === workMode) &&
        (!experience || j.experience_required.toString() === experience.toString()) &&
        salaryMatch &&
        (!search ||
          j.job_title.toLowerCase().includes(search) ||
          j.company_name.toLowerCase().includes(search))
      );
    });

    renderJobCards(filtered);
  }
  document.getElementById("filter-btn").addEventListener("click", filterJobs);

  document.getElementById("filter-category").addEventListener("change", filterJobs);
  document.getElementById("filter-salary").addEventListener("change", filterJobs);
  document.getElementById("filter-experience").addEventListener("change", filterJobs);
  document.getElementById("filter-workmode").addEventListener("change", filterJobs);
  document.getElementById("search-input").addEventListener("input", filterJobs);
  populateFilters(allJobs);
  renderJobCards(allJobs);
});
