const db = require("../config/db");

const Employee = {
  /**
   * ==================================================================
   * ! GET PROFILE DETAILS (PERSONAL DETAILS + EDUCATION + SKILL)
   * ===================================================================
   */
  getProfileData: (username, dbres) => {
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
    up.profile_file_name AS profile_image_name,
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
    LEFT JOIN user_profiles up ON u.id = up.user_id 
    LEFT JOIN employee_skills es ON u.id = es.user_id
    LEFT JOIN employee_education ed ON u.id = ed.user_id
    WHERE u.username = ?
    GROUP BY u.id;
`;

      db.query(sql, [username], (err, result) => {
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
          profile_image: user.profile_image_name || "", 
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
  },

  /**=======================================
   * ! UPDATE  PROFILE INFORMATION
   * ========================================
   */

  updateProfileData: (formData, dbres) => {
    /**
     * Update Employee Profile
     *
     * Tables affected:
     * 1. employee
     * 2. employee_skills
     * 3. employee_education
     */

    try {
      const {
        user_id,
        phone,
        dob,
        gender,
        city,
        country,
        pin_code,
        experience,
        preferred_job_type,
        preferred_location,
        expected_salary,
      } = formData;

      // ------------------------------
      //  Employee insert/update
      // ------------------------------
      const empValues = [
        user_id,
        phone,
        dob,
        gender,
        city,
        country,
        pin_code,
        experience,
        preferred_job_type,
        preferred_location,
        expected_salary,
      ];

      const empSql = `
      INSERT INTO employee
      (user_id, phone, dob, gender, city, country, pin_code, experience, preferred_job_type, preferred_location, expected_salary)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        phone = VALUES(phone),
        dob = VALUES(dob),
        gender = VALUES(gender),
        city = VALUES(city),
        country = VALUES(country),
        pin_code = VALUES(pin_code),
        experience = VALUES(experience),
        preferred_job_type = VALUES(preferred_job_type),
        preferred_location = VALUES(preferred_location),
        expected_salary = VALUES(expected_salary)
    `;

      db.query(empSql, empValues, (err, result) => {
        if (err) return dbres(err, null);

        if (result.affectedRows === 1 || result.affectedRows === 2) {
          return dbres(null, {
            success: true,
            message: "profile Information saved",
          });
        } else {
          return dbres(null, {
            success: false,
            message: "NO changed Saved",
          });
        }
      });
    } catch (err) {
      console.error("Unexpected error:", err);
      dbres(err, null);
    }
  },

  deleteProfile: (user_id, dbres) => {
    try {
      sql = "DELETE FROM employee WHERE user_id = ? ";

      db.query(sql, [user_id], (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        if (result.affectedRows === 0) {
          return dbres(err, null);
        }

        return dbres(null, {
          success: true,
          message: "Profile Deleted Successfully",
        });
      });
    } catch (err) {
      return dbres(err, null);
    }
  },

  //!<-------------------------------SKILL RELATED ACTION ------------------------------------>

  /**=======================================
   * ! GET  SKILLS
   * ========================================
   */

  getSkills: (user_id, dbres) => {
    const sql = "SELECT id, skill_name FROM employee_skills WHERE user_id = ?";
    db.query(sql, [user_id], (err, result) => {
      if (err) return dbres(err, null);

      return dbres(null, result);
    });
  },

  /**=======================================
   * ! ADD SKILLS
   * ========================================
   */
 
  addSkill: (formData, dbres) => {
    try {
      const { id, user_id, skill_name } = formData;

      if (id) {
        // console.log("update");

        const updateSql = "UPDATE employee_skills SET skill_name = ? WHERE user_id = ? AND id = ?";

        db.query(updateSql, [skill_name, user_id, id], (err, result) => {
          if (err) {
            return dbres(err, null);
          }
          if (result.affectedRows > 0) {
            return dbres(null, {
              success: true,
              message: "Skill updated successfully!",
            });
          } else {
            return dbres(null, {
              success: false,
              message: "Skill not found or no changes made.",
            });
          }
        });
      } else {
        const skills = Array.isArray(skill_name) ? skill_name : [skill_name];

        // Prepare multi-row values [ [user_id, skill], [user_id, skill], ...]
        const skillValues = skills.map((skill) => [user_id, skill]);

        // Use VALUES ? for bulk insert
        const insertSql = "INSERT IGNORE INTO employee_skills (user_id, skill_name) VALUES ?";

        db.query(insertSql, [skillValues], (err, result) => {
          if (err) return dbres(err, null);

          return dbres(null, {
            success: true,
            message:
              result.affectedRows > 0
                ? "New skill(s) added successfully!"
                : "Skill(s) already exist!",
          });
        });
      }
    } catch (err) {
      return dbres(err, null);
    }
  },

  /**=======================================
   * ! DELETE SKILL
   * ========================================
   */

  deleteSkill: (formData, dbres) => {
    try {
      const { user_id, skill_name } = formData;
      const sql = "DELETE FROM employee_skills WHERE user_id  =  ? AND skill_name = ? ";

      db.query(sql, [user_id, skill_name], (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        if (result.affectedRows > 0) {
          return dbres(null, {
            success: true,
            message: "Skill deleted successfully!",
          });
        } else {
          return dbres(null, {
            success: false,
            message: "Skills Not found",
          });
        }
      });
    } catch (err) {
      return dbres(err, null);
    }
  },

  //!<-------------------------------EDUCATION RELATED ACTION ------------------------------------>

  

    /**=======================================
   * ! GET  EDUCATION
   * ========================================
   */

  getEducation: (user_id, dbres) => {
    const sql = "SELECT id ,  degree , institute , year_of_passing , grade FROM employee_education WHERE user_id = ?";
    db.query(sql, [user_id], (err, result) => {
      if (err) return dbres(err, null);

      return dbres(null, result);
    });
  },



  /**=======================================
   * ! UPDATE  EDUCATION
   * ========================================
   */

  addEducation: (formData, dbres) => {
    try {
      const { user_id, degree, institute, year_of_passing, grade, id } = formData;

      if (id) {

         const updateSql = `
        UPDATE employee_education 
        SET 
          degree = ?, 
          institute = ?, 
          year_of_passing = ?, 
          grade = ?
        WHERE id = ? AND user_id = ?
      `;

      db.query(updateSql, [degree, institute, year_of_passing, grade, id, user_id], (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        if (result.affectedRows === 0) {
          return dbres(null, {
            success: false,
            message: "No education record found to update",
          });
        }

        return dbres(null, {
          success: true,
          message: "Education updated successfully",
        });
      });
        
      } else {      
      const sql = `INSERT INTO employee_education(user_id ,  degree ,  institute  ,  year_of_passing , grade)VALUES(?,?,?,?,?) 
      ON DUPLICATE KEY UPDATE
      institute = VALUES(institute) ,
      year_of_passing = VALUES(year_of_passing) ,
      grade = VALUES(grade)

      
      `;
      db.query(sql, [user_id, degree, institute, year_of_passing, grade], (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        dbres(null, {
          success: true,
          message: "Education Updated Successfully",
        });
      });

    }

    } catch (err) {
      return dbres(err, null);
    }
  },

  /**=======================================
   * ! DELETE EDUCATION
   * ========================================
   */

  deleteEducation: (formData, dbres) => {
    const { user_id, id } = formData;
    try {
      const sql = "DELETE FROM employee_education WHERE user_id  =  ? AND id = ? ";

      db.query(sql, [user_id ,  id], (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        if (result.affectedRows > 0) {
          return dbres(null, {
            success: true,
            message: "Education deleted successfully!",
          });
        } else {
          return dbres(null, {
            success: false,
            message: "Education  Not found",
          });
        }
      });
    } catch (err) {
      return dbres(err, null);
    }
  },

  /**=======================================
   * ! GET EXISTING  RESUME
   * ========================================
   */

  getExistingResume: (user_id, dbres) => {
    const sql = "SELECT * FROM resumes WHERE user_id = ?";
    db.query(sql, [user_id], (err, result) => {
      if (err) {
        return dbres(err, null);
      }
      if (result.length > 0) {
        return dbres(null, result[0]);
      }
      return dbres(null, null);
    });
  },

  /**=======================================
   * ! UPLOAD RESUME
   * ========================================
   */


  
  viewResume: (user_id, dbres) => {
    const sql = "SELECT id , file_name  FROM resumes WHERE user_id = ?";
    db.query(sql, [user_id], (err, result) => {
      if (err) return dbres(err, null);

      return dbres(null, result);
    });
  },

  uploadResume: (resumeData, dbres) => {
    const { user_id, fileName, filePath } = resumeData;

    sql = `INSERT INTO resumes(user_id , file_name ,  file_path)VALUES(?,?,?)
     ON DUPLICATE KEY UPDATE
      file_name = VALUES(file_name),
      file_path = VALUES(file_path) `;

    const resumeInfo = [user_id, fileName, filePath];
    db.query(sql, resumeInfo, (err, result) => {
      if (err) {
        return dbres(err, null);
      }

      if (result.affectedRows > 0) {
        return dbres(null, {
          success: true,
          message: "Resume Uploaded Successfully",
        });
      } else {
        return dbres(null, {
          success: false,
          message: "Resume not  Uploaded",
        });
      }
    });
  },

  /**=======================================
   * ! DELETE RESUME
   * ========================================
   */
  
  deleteResume: (user_id, dbres) => {
    console.log(user_id);
    try {
      const sql = "DELETE FROM resumes WHERE user_id  = ?";
      db.query(sql, [user_id], (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        if (result.affectedRows > 0) {
          // Account deleted
          return dbres(null, {
            success: true,
            message: "Resume deleted successfully.",
          });
        } else {
          // No user found
          return dbres(null, {
            success: false,
            message: "No Resume found.",
          });
        }
      });
    } catch (err) {
      return dbres(err, null);
    }
  },

  

  
  
  /**=======================================
   * ! GET EXISTING PROFILE PHOTO 
   * ========================================
   */

  getExistingProfile:(user_id ,  dbres)=> {
   const sql = "SELECT * FROM user_profiles WHERE user_id = ?";
    db.query(sql, [user_id], (err, result) => {
      if (err) {
        return dbres(err, null);
      }
      if (result.length > 0) {
        return dbres(null, result[0]);
      }
      return dbres(null, null);
    });
  },


  /**=======================================
   * ! UPLOAD PROFILE PHOTO 
   * ========================================
   */


  uploadProfilePhoto: (profileData, dbres) => {
       const { user_id, profile_file_name, profile_file_path } = profileData;

    sql = `INSERT INTO user_profiles(user_id , profile_file_name ,  profile_file_path)VALUES(?,?,?)
     ON DUPLICATE KEY UPDATE
      profile_file_name = VALUES(profile_file_name),
      profile_file_path = VALUES(profile_file_path) `;

    const profileInfo = [user_id, profile_file_name, profile_file_path];
    db.query(sql, profileInfo, (err, result) => {
      if (err) {
        return dbres(err, null);
      }

      if (result.affectedRows > 0) {
        return dbres(null, {
          success: true,
          message: "Profile Uploaded Successfully",
        });
      } else {
        return dbres(null, {
          success: false,
          message: "Profile not  Uploaded",
        });
      }
    });


    
  }




  // 

}; //module close

module.exports = Employee;
