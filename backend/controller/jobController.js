const Jobs = require("../models/jobModel");

//!<------------JOBS ROUTE ACCESSED BY EMPLOYEE AND EMPLOYER ALSO GUEST USER -------------------------->

/**
 * =============================================
 * ! GET ALL JOBS CONTROLLER
 * ===========================================
 */

//?START
exports.getAllJobs = (req, res) => {
  console.log("Fetching all jobs");
  try {
    Jobs.getAllJobs((err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Internal Server Error." + err,
        });
      }

      if (result && result.success && result.data.length > 0) {
        return res.status(200).json({
          success: true,
          data: result.data,
        });
      } else {
        return res.status(404).json({
          success: false,
          message: "Job(s) Not found.",
        });
      }
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error." + err,
    });
  }
};
//?END

/**
 * =============================================
 * ! GET  JOB BY ID CONTROLLER
 * ===========================================
 */

//?START
exports.getJobById = (req, res) => {
  // console.log("Fetching job by ID:", req.params.jobId);

  const job_id = req.params.jobId;
  try {
    Jobs.getJobById(job_id, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Internal Server Error." + err,
        });
      }

      if (result && result.success && result.data.length > 0) {
        return res.status(200).json({
          success: true,
          data: result.data[0],
        });
      } else {
        return res.status(404).json({
          success: false,
          message: "Job Not found.",
        });
      }
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error." + err,
    });
  }
};
//?END

//!<-----------------------------JOBS ROUTE ACCESSED BY EMPLOYEE--------------------------------->

/**
 * =============================================
 * ! APPLY NEW  JOB CONTROLLER
 * ===========================================
 */

//?START
exports.newApply = (req, res) => {
  // console.log("New job application by:", req.user);

  const user_id = req.session.user_id;
  const { job_id } = req.body;

  Jobs.newApply({ user_id, job_id }, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error" + err,
      });
    }

    if (result.success) {
      return res.status(200).json({
        success: false,
        message: result.message,
      });
    } else {
      return res.status(409).json({
        success: false,
        message: result.message,
      });
    }
  });
};
//?END

/**
 * =============================================
 * ! CHECK APPLIED  JOB CONTROLLER
 * ===========================================
 */

//?START
exports.appliedJobs = (req, res) => {
  try {
    const user_id = req.session.user_id;

    Jobs.getAppliedJobs(user_id, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Internal server error " + err,
        });
      }

      if (result && result.success && result.data.length > 0) {
        return res.status(200).json({
          success: true,
          data: result.data,
        });
      } else {
        return res.status(404).json({
          success: false,
          message: "No Applied Jobs.",
        });
      }
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error" + err,
    });
  }
};
//?END

/**
 * =============================================
 * ! DELETE APPLIED  JOB CONTROLLER
 * ===========================================
 */

exports.deleteAppliedJob = (req, res) => {
  // console.log("Deleting applied job:", req.params.jobId);
  const user_id = req.session.user_id;
  const job_id = req.params.jobId;

  Jobs.deleteAppliedJob({ user_id, job_id }, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error" + err,
      });
    }

    if (result.success) {
      return res.status(200).json({
        success: true,
        message: result.message,
      });
    } else {
      return res.status(404).json({
        success: false,
        message: result.message,
      });
    }
  });
};

//!<-----------------------------JOBS ROUTE ACCESSED BY EMPLOYER--------------------------------->

//?START
exports.jobByEmployer = (req, res) => {
  const user_id = req.session.user_id;
  try {
    Jobs.jobByEmployer(user_id, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Internal Server Error." + err,
        });
      }

      if (result && result.success && result.data.length > 0) {
        return res.status(200).json({
          success: true,
          data: result.data,
        });
      } else {
        return res.status(404).json({
          success: false,
          message: "Job Not found.",
        });
      }
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error." + err,
    });
  }
};
//?END

/**
 * =============================================
 * ! CREATE  NEW  JOB CONTROLLER ( FOR EMPLOYER)
 * ===========================================
 */
 
exports.createNewJob = (req, res) => {
  // console.log("Creating new job by employer:", req.user);
  try {
    const formData = req.body;

    //? validation and sanitization pending

    user_id = req.session.user_id;

    if (!user_id) {
      return res.status(500).json({
        success: false,
        message: "User not logged in or session expired. ",
      });
    }

    const {
      job_title,
      job_type,
      category,
      experience_required,
      qualification,
      description,
      skills_required,
      responsibilities,
      min_salary,
      max_salary,
      salary_type,
      work_mode,
      vacancies,
      application_deadline,
      status,
    } = formData;

    const jobInfo = {
      user_id,
      job_title,
      job_type,
      category,
      experience_required,
      qualification,
      description,
      skills_required,
      responsibilities,
      min_salary,
      max_salary,
      salary_type,
      work_mode,
      vacancies,
      application_deadline,
      status,
    };

    Jobs.createNewJob(jobInfo, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Internal server error" + err,
        });
      }

      return res.status(200).json({
        success: true,
        message: result.message,
      });
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error " + err,
    });
  }
};

/**
 * =============================================
 * ! UPDATE POSTED JOB CONTROLLER ( FOR EMPLOYER)
 * ===========================================
 */

exports.updateJobById = (req, res) => {
  // console.log("Updating job:", req.params.jobId);
  const job_id = req.params.jobId;

  const {
    job_title,
    job_type,
    category,
    experience_required,
    qualification,
    description,
    skills_required,
    responsibilities,
    min_salary,
    max_salary,
    salary_type,
    work_mode,
    vacancies,
    application_deadline,
    status,
  } = req.body;

  // validation pending

  const updatedJobInfo = {
    job_id,
    job_title,
    job_type,
    category,
    experience_required,
    qualification,
    description,
    skills_required,
    responsibilities,
    min_salary,
    max_salary,
    salary_type,
    work_mode,
    vacancies,
    application_deadline,
    status,
  };

  Jobs.updateJob(updatedJobInfo, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error" + err,
      });
    }

    if (result.success) {
      return res.status(200).json({
        success: true,
        message: result.message,
      });
    } else {
      return res.status(404).json({
        success: true,
        message: result.message,
      });
    }
  });
};

/**
 * =============================================
 * ! DELETE POSTED JOB CONTROLLER ( FOR EMPLOYER)
 * ===========================================
 */
exports.deleteJobById = (req, res) => {
  // console.log("Deleting job:", req.params.jobId);
  try {
    const job_id = req.params.jobId;

    if (!job_id) {
      return res.status(400).json({
        success: false,
        message: "Job ID is required.",
      });
    }

    Jobs.deleteJob(job_id, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Internal Server Error" + err,
        });
      }

      if (result.success) {
        return res.status(200).json({
          success: true,
          message: result.message,
        });
      } else {
        return res.status(404).json({
          success: false,
          message: result.message,
        });
      }
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error" + err,
    });
  }
};

/*******************************
 * ! GET ALL APPLICATIONS BY EMPLOYER
 *******************************/

exports.getApplicationsByEmployer = async (req, res) => {
  const employer_id = req.session.user_id;

  try {
    Jobs.getApplicationsByEmployer(employer_id, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Database error: " + err.message,
        });
      }

      if (!result || result.length === 0) {
        return res.status(404).json({
          success: false,
          message: "No applications found.",
        });
      }

      return res.status(200).json({
        success: true,
        data: result,
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error: " + error.message,
    });
  }
};

/*******************************
 * ! UPDATE APPLICATION STATUS
 *******************************/
exports.updateApplicationStatus = async (req, res) => {
  const { application_id, status } = req.body;

  if (!application_id || !status) {
    return res.status(400).json({
      success: false,
      message: "application_id and status are required",
    });
  }

  try {
    Jobs.updateApplicationStatus(application_id, status, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Database error: " + err.message,
        });
      }

      return res.status(200).json({
        success: true,
        message: "Application status updated successfully.",
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error: " + error.message,
    });
  }
};



/*******************************
 * ! GET  APPLICANT DETAILS
 *******************************/

exports.getApplicantDetails = (req, res) => {
  const applicant_id = req.params.id;
  try {
    Jobs.getApplicantDetails(applicant_id, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Database error: " + err.message,
        });
      }

      if (!result || result.length === 0) {
        return res.status(404).json({
          success: false,
          message: "No applications found.",
        });
      }

      return res.status(200).json({
        success: true,
        data: result,
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error: " + error.message,
    });
  }
};
