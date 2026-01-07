const Employee = require("../models/employeeModel");
const fs = require("fs");
const path = require("path");

/**
 * ==============================================
 *!   ***************PROFILE  *******************
 *==============================================
 */

exports.getProfile = (req, res) => {
  try {
    const username = req.session.username;

    Employee.getProfileData(username, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Internal Server Error" + err,
        });
      }

      return res.status(200).json({
        success: true,
        message: "Profile Data",
        data: result,
      });
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error" + err,
    });
  }
};

exports.updateProfile = (req, res) => {
  const formData = {
    ...req.body,
    user_id: req.session.user_id,
  };

  //!sanitize and validate data

  Employee.updateProfileData(formData, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: err,
      });
    }

    return res.status(200).json({
      success: true,
      message: result,
    });
  });
};

exports.deleteProfile = (req, res) => {
  try {
    user_id = req.session.user_id;
    Employee.deleteProfile(user_id, (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }
      return res.status(200).json(result);
    });
  } catch (err) {
    res.status(500).json({
      success: true,
      message: "Internal Server Error" + err,
    });
  }
};

/**
 * ==============================================
 *!   *************** SKILLS *******************
 *==============================================
 */

exports.getSkills = (req, res) => {
  const user_id = req.session.user_id; // get from session
  Employee.getSkills(user_id, (err, data) => {
    if (err) return res.status(500).json({ success: false, message: "Database error", error: err });
    res.json({ success: true, skills: data });
  });
};

exports.addSkill = (req, res) => {
  // const formData = { ...req.body, user_id: req.session.user_id };
  const user_id = req.session.user_id;
  const { id, skill_name } = req.body;

  let if_id = id ? id : "";
  const formData = { id: if_id, user_id, skill_name };

  Employee.addSkill(formData, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error" + err,
      });
    }

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  });
};

exports.deleteSkill = (req, res) => {
  const user_id = req.session.user_id;
  const { skill_name } = req.body;

  const formData = { user_id, skill_name };

  if (!user_id) {
    return res.status(400).json({
      success: false,
      message: "User not logged in or session expired.",
    });
  }

  if (!skill_name) {
    return res.status(400).json({
      success: false,
      message: "Skill name is required.",
    });
  }

  Employee.deleteSkill(formData, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Internal server error " + err,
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

/**
 * ==================================================================
 *!   ***************ADD EDUCATION *******************
 *====================================================================
 */

exports.getEducation = (req, res) => {
  const user_id = req.session.user_id; // get from session
  Employee.getEducation(user_id, (err, data) => {
    if (err) return res.status(500).json({ success: false, message: "Database error", error: err });
    res.json({ success: true, education: data });
  });
};

exports.addEducation = (req, res) => {
  const formData = {
    ...req.body,
    user_id: req.session.user_id,
  };
  Employee.addEducation(formData, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error " + err,
      });
    }
    return res.status(200).json({
      success: result.success,
      message: result.message,
    });
  });
};

exports.deleteEducation = (req, res) => {
  const user_id = req.session.user_id;
  const { id } = req.body;

  const formData = { user_id, id };

  if (!user_id) {
    return res.status(400).json({
      success: false,
      message: "User not logged in or session expired.",
    });
  }

  Employee.deleteEducation(formData, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Internal server error " + err,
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

/**
 * ==============================================
 *!   *************** RESUME *******************
 *==============================================
 */

exports.viewResume = (req, res) => {
  const user_id = req.session.user_id; // get from session
  Employee.viewResume(user_id, (err, data) => {
    if (err) return res.status(500).json({ success: false, message: "Database error", error: err });
    res.json({ success: true, resume: data });
  });
};

exports.uploadResume = (req, res) => {
  // Multer stores the uploaded file in req.file

  const uploadedFile = req.file;
  const filePath = uploadedFile.path; // saved file path
  const fileName = uploadedFile.filename;
  const user_id = req.session.user_id;
  const resumeData = { user_id, fileName, filePath };

  Employee.getExistingResume(user_id, (err, existingResume) => {
    if (err) {
      return res.status(500).json({ success: false, message: err });
    }

    // Delete old file if exists
    if (existingResume && existingResume.file_path) {
      fs.unlink(path.resolve(existingResume.file_path), (err) => {
        if (err) {
          res.status(404).json({
            success: false,
            message: "Old resume not found or already deleted:",
            err,
          });
        }
        // console.log("Old resume not found or already deleted:", err);
      });
    }
  });

  Employee.uploadResume(resumeData, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "controller Internal Server Error - Resume Not Uploaded ",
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

exports.deleteResume = (req, res) => {
  try {
    const user_id = req.session.user_id;

    Employee.getExistingResume(user_id, (err, existingResume) => {
      if (err) {
        return res.status(500).json({ success: false, message: err });
      }

      // Delete old file if exists
      if (existingResume && existingResume.file_path) {
        fs.unlink(path.resolve(existingResume.file_path), (err) => {
          if (err) {
            res.status(500).json({
              success: false,
              message: "internal server error " + err,
            });
          }
        });
      }
    });

    if (!user_id) {
      return res.status(400).json({
        success: false,
        message: "User not logged in or session expired.",
      });
    }

    Employee.deleteResume(user_id, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Resume can't be deleted" + err,
        });
      }

      if (result.success) {
        req.session.destroy(() => {
          res.status(200).json({
            success: true,
            message: result.message,
          });
        });
      } else {
        res.status(404).json({
          success: false,
          message: result.message,
        });
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error" + err,
    });
  }
};

//!<--------------------------- change profile image ---------------->

exports.changeProfileImage = (req, res) => {
  try {
    const uploadedFile = req.file;
    const profile_file_path = uploadedFile.path; // saved file path
    const profile_file_name = uploadedFile.filename;
    const user_id = req.session.user_id;
    const profileData = { user_id, profile_file_path, profile_file_name };

    console.log(profileData);

    Employee.getExistingProfile(user_id, (err, existingProfile) => {
      if (err) {
        return res.status(500).json({ success: false, message: err });
      }

      // Delete old file if exists
      if (existingProfile && existingProfile.profile_file_path) {
        fs.unlink(path.resolve(existingProfile.profile_file_path), (err) => {
          if (err) {
            res.status(404).json({
              success: false,
              message: "Old Profile not found or already deleted:",
              err,
            });
          }
        });
      }

      Employee.uploadProfilePhoto(profileData, (err, result) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: "Internal Server Error - Profile Not Uploaded ",
          });
        }

        if (result.success) {
          return res.status(200).json({
            success: true,
            message: result.message,
            file_path: profile_file_path,
            file_name: profile_file_name,
          });
        } else {
          return res.status(404).json({
            success: true,
            message: result.message,
          });
        }
      });
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
