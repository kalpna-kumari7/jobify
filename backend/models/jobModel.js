const db = require("../config/db");

const Jobs = {
  /**
   * ====================================
   *! GET ALL JOBS
   * ====================================
   */

  getAllJobs: (dbres) => {
    try {
      const sql = `
SELECT 
  j.id AS job_id,
  j.job_title,
  j.job_type,
  j.category,
  j.experience_required,
  j.qualification,
  j.description AS job_description,
  j.skills_required,
  j.responsibilities,
  j.min_salary,
  j.max_salary,
  j.salary_type,
  j.work_mode,
  j.vacancies,
  j.application_deadline,
  j.status AS job_status,
  e.company_name,
  e.company_email,
  e.company_phone,
  e.website,
  e.industry,
  e.company_size,
  e.founded_year,
  e.headquarters,
  e.branches,
  e.location,
  e.description AS company_description,
  e.contact_person
FROM jobs j
INNER JOIN employer_profile e ON j.user_id = e.user_id
WHERE j.status = 'open';

      

      `;

      db.query(sql, (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        if (result.length > 0) {
          return dbres(null, {
            success: true,
            data: result,
          });
        } else {
          return dbres(null, {
            success: false,
            data: [],
          });
        }
      });
    } catch (err) {
      return dbres(err, null);
    }
  },

  /**
   * ====================================
   *! GET  JOBS BY ID
   * ====================================
   */

  getJobById: (id, dbres) => {
    const sql = `
          SELECT 
    j.id AS job_id,
    j.job_title,
    j.job_type,
    j.category,
    j.experience_required,
    j.qualification,
    j.description AS job_description,
    j.skills_required,
    j.responsibilities,
    j.min_salary,
    j.max_salary,
    j.salary_type,
    j.work_mode,
    j.vacancies,
    j.application_deadline,
    j.status AS job_status,
    e.company_name,
    e.company_email,
    e.company_phone,
    e.website,
    e.industry,
    e.company_size,
    e.founded_year,
    e.headquarters,
    e.branches,
    e.location AS company_location,
    e.description AS company_description,
    e.contact_person
    FROM jobs j
      INNER JOIN employer_profile e
        ON j.user_id = e.user_id
      WHERE j.id=?
    `;

    db.query(sql, [id], (err, result) => {
      if (err) {
        return dbres(err, null);
      }

      if (result.length > 0) {
        return dbres(null, {
          success: true,
          data: result,
        });
      } else {
        return dbres(null, {
          success: false,
          data: [],
        });
      }
    });
  },

  
  /**
   * ====================================
   *! NEW JOB APPLY
   * ====================================
   */

  newApply: ({ user_id, job_id }, dbres) => {
    try {
      // Check  job exists
      const checkJobSql = `SELECT id FROM jobs WHERE id = ?`;
      db.query(checkJobSql, [job_id], (err, jobResult) => {
        if (err) return dbres(err, null);

        if (jobResult.length === 0) {
          return dbres(null, {
            success: false,
            message: "Job not found or no longer available.",
          });
        }

        // Check already applied
        const checkSql = `SELECT id FROM applications WHERE user_id = ? AND job_id = ?`;
        db.query(checkSql, [user_id, job_id], (err, rows) => {
          if (err) return dbres(err, null);

          if (rows.length > 0) {
            return dbres(null, {
              success: false,
              code: 409,
              message: "You have already applied for this job.",
            });
          }

          // Step 3: Apply job
          const insertSql = `INSERT INTO applications (user_id, job_id) VALUES (?, ?)`;
          db.query(insertSql, [user_id, job_id], (err, result) => {
            if (err) return dbres(err, null);

            if (result.affectedRows > 0) {
              return dbres(null, {
                success: true,
                message: "Job applied successfully!",
              });
            } else {
              return dbres(null, {
                success: false,
                message: "Failed to apply for the job.",
              });
            }
          });
        });
      });
    } catch (err) {
      return dbres(err, null);
    }
  },

  /**
   * ====================================
   *! GET  APPLIED  JOBS BY ID
   * ====================================
   */

  getAppliedJobs: (user_id, dbres) => {
    try {
      // const sql = "SELECT * FROM applications WHERE user_id = ?";
      const sql = `
      SELECT 
    a.id AS application_id,
    a.applied_at,
    a.status,
    j.id AS job_id,
    j.job_title,
    j.job_type,
    j.category,
    j.experience_required,
    j.qualification,
    j.description AS job_description,
    j.skills_required,
    j.responsibilities,
    j.min_salary,
    j.max_salary,
    j.salary_type,
    j.work_mode,
    j.vacancies,
    e.user_id AS employer_id,
    e.company_name,
    e.company_email,
    e.company_phone,
    e.website,
    e.industry,
    e.company_size,
    e.founded_year,
    e.headquarters,
    e.branches,
    e.location,
    e.description AS company_description,
    e.contact_person
FROM applications a
JOIN jobs j ON a.job_id = j.id
JOIN employer_profile e ON j.user_id = e.user_id
WHERE a.user_id = ?

      `;

      db.query(sql, [user_id], (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        if (result.length > 0) {
          return dbres(null, {
            success: true,
            data: result,
          });
        } else {
          return dbres(null, {
            success: false,
            data: [],
          });
        }
      });
    } catch (err) {
      console.log(err);
      return dbres(err, null);
    }
  },

  /**
   * ====================================
   *! DELETE APPLIED  JOBS BY ID
   * ====================================
   */

  deleteAppliedJob: ({ user_id, job_id }, dbres) => {
    const checkJobSql = `SELECT id FROM applications WHERE user_id = ?  AND job_id = ? `;
    db.query(checkJobSql, [user_id, job_id], (err, jobResult) => {
      if (err) return dbres(err, null);

      if (jobResult.length === 0) {
        return dbres(null, {
          success: false,
          message: "Job not found or no longer available.",
        });
      }

      const deleteSql = "DELETE FROM applications WHERE user_id = ?  AND job_id = ? ";
      db.query(deleteSql, [user_id, job_id], (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        if (result.affectedRows > 0) {
          return dbres(null, {
            success: true,
            message: "Applied Job deleted successfully.",
          });
        } else {
          return dbres(null, {
            success: false,
            message: "Record not found or already deleted.",
          });
        }
      });
    });
  },

  

  /**
   * !-----------------------------EMPLOYER ACCESSED MODEL-----------------------
   */


  
  
  /**
   * ====================================
   *! GET  JOBS BY ID
   * ====================================
   */

  jobByEmployer: (id, dbres) => {
    const sql = `
          SELECT 
    id AS job_id,
  job_title,
    job_type,
    category,
    experience_required,
    qualification,
    description AS job_description,
    skills_required,
    responsibilities,
    min_salary,
    max_salary,
    salary_type,
    work_mode,
    vacancies,
    application_deadline,
    status AS job_status
    
    FROM jobs  WHERE user_id=?
    `;

    db.query(sql, [id], (err, result) => {
      if (err) {
        return dbres(err, null);
      }

      if (result.length > 0) {
        return dbres(null, {
          success: true,
          data: result,
        });
      } else {
        return dbres(null, {
          success: false,
          data: [],
        });
      }
    });
  },



  
  /**
   * ====================================================
   * ! CREATE NEW JOB
   * ===================================================
   */

  createNewJob: (formData, dbres) => {
    try {
      const {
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
      } = formData;

      const FieldValue = [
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
      ];
	  

      sql = `INSERT INTO jobs( user_id,job_title,job_type,category,experience_required,qualification,description,skills_required,responsibilities, min_salary,max_salary,salary_type,work_mode,vacancies,application_deadline,status)VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;

			
      db.query(sql, FieldValue, (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        if (result.affectedRows === 1) {
          return dbres(null, {
            success: true,
            message: "New job posted." + Date(),
          });
        } else {
          return dbres(null, {
            success: true,
            message: "job not  posted.",
          });
        }
      });
    } catch (err) {
      return dbres(err, null);
    }
  },

  
  /**
   * ====================================================
   * ! UPDATE  JOB
   * ===================================================
   */

  updateJob: (formData, dbres) => {
    const {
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
    } = formData;

    const values = [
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
      job_id,
    ];

    const sql = `UPDATE jobs SET job_title=?, job_type=?, category=?, experience_required=?, qualification=?, description=?, skills_required=?, responsibilities=?, min_salary=?, max_salary=?, salary_type=?, work_mode=?, vacancies=?, application_deadline=?, status=? WHERE id=?`;

    db.query(sql, values, (err, result) => {
      if (err) {
        return dbres(err, null);
      }

      if (result.affectedRows > 0) {
        return dbres(null, {
          success: true,
          message: "Job updated Successfully.",
        });
      } else {
        return dbres(null, {
          success: false,
          message: "Job not found to update.",
        });
      }
    });
  },

  /**
   * ====================================================
   * ! DELETE JOB
   * ===================================================
   */

  deleteJob: (job_id, dbres) => {
    try {
      sql = "DELETE FROM jobs WHERE id = ? ";

      db.query(sql, [job_id], (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        if (result.affectedRows > 0) {
          return dbres(null, {
            success: true,
            message: "Job deleted successfully.",
          });
        } else {
          // No job found
          return dbres(null, {
            success: false,
            message: "No job found with this id.",
          });
        }
      });
    } catch (err) {
      return dbres(err, null);
    }
  },


  

  
  /*******************************
 * ! GET  ALL APPLICATION BY EMPLOYER
 *******************************/


  getApplicationsByEmployer: (id, dbres) => {
    const sql = `
      SELECT 
  a.id AS application_id,
  a.status AS application_status,

  j.id AS job_id,
  j.job_title,
  j.category,

  u.id AS user_id,
  u.name AS applicant_name,
  u.email AS applicant_email

FROM applications a
INNER JOIN jobs j ON a.job_id = j.id
INNER JOIN user u ON a.user_id = u.id

WHERE j.user_id =?

      
       `;

    db.query(sql, [id], (err, result) => {
      if (err) {
        return dbres(err, null);
      }

      if (result.length > 0) {
        return dbres(null, {
          success: true,
          data: result,
        });
      } else {
        return dbres(null, {
          success: false,
          data: [],
        });
      }
    });
  },

  
  /*******************************
 * ! UPDATE APPLICATION STATUS
 *******************************/
updateApplicationStatus : (application_id, status, dbres) => {
    const sql = `UPDATE applications SET status = ? WHERE id = ?`;

    db.query(sql, [status, application_id], (err, result) => {
      if (err) return dbres(err, null);
      return dbres(null, result);
    });
  },



  /*******************************
 * ! GET APPLICANT DETAILS  
 *******************************/


  getApplicantDetails: (applicant_id, dbres) => {
        try {
      let sql = `SELECT 
    u.id AS user_id,
    u.name AS employee_name,
    u.username,
    u.email,
    e.phone,
    e.dob,
    e.gender,
    e.city,
    e.country,
    e.pin_code,
    e.experience,
    e.preferred_job_type,
    e.preferred_location,
    e.expected_salary,
      r.file_name,

    GROUP_CONCAT(DISTINCT es.skill_name) AS skills,
    CONCAT(
  '[',
  GROUP_CONCAT(
    DISTINCT CONCAT(
      '{"degree":"', ed.degree, '",',
      '"institute":"', ed.institute, '",',
      '"year_of_passing":"', ed.year_of_passing, '",',
      '"grade":"', ed.grade, '"}'
    )
    SEPARATOR ','
  ),
  ']'
) AS education
    FROM user u
    LEFT JOIN employee e ON u.id = e.user_id
    LEFT JOIN employee_skills es ON u.id = es.user_id
    LEFT JOIN employee_education ed ON u.id = ed.user_id
    LEFT JOIN resumes r ON u.id = r.user_id

    WHERE u.id = ?
`;
          

      db.query(sql, [applicant_id], (err, result) => {
        if (err) {
          return dbres(err, null);
        }
        if (result.length === 0) {
          return dbres(null, null); // no employee found
        }
      

        const user = result[0];
        return dbres(null, {
          name: user.employee_name,
          username: user.username,
          email: user.email,
          phone: user.phone || "",
          dob: user.dob || "",
          gender: user.gender || "",
          city: user.city || "",
          country: user.country || "",
          pin_code: user.pin_code || "",
          experience: user.experience || "",
          preferred_job_type: user.preferred_job_type || "",
          preferred_location: user.preferred_location || "",
          expected_salary: user.expected_salary || "",
          skills: user.skills ? user.skills.split(",") : [],
          education: user.education ? JSON.parse(user.education) : [],
          file_name: user.file_name || ""
        });
      });
    } catch (err) {
      dbres(
        {
          success: false,
          message: "Internal Server Error!" + err,
        },
        null
      );
    }
    
  }



};

module.exports = Jobs;
