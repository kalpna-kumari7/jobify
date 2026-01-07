const Employer = require("../models/employerModel");

/**
 * ====================================================
 * !  EMPLOYER PROFILE-> GET , UPDATE AND DELETE
 * ===================================================
 */

exports.getProfile = (req, res) => {
  username = req.session.username;

  Employer.getProfile(username, (err, result) => {
    if (err) {
      return res.status(404).json({
        success: false,
        message: "Data Not Found" + err,
      });
    }

    return res.status(200).json({
      success: true,
      data: result,
    });
  });
};

exports.updateProfile = (req, res) => {
  try {
    const formData = req.body;

    const user_id = req.session.user_id;

    Employer.updateProfile(user_id, formData, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Internal server error " + err,
        });
      }

      return res.status(200).json({
        success: true,
        message: result.message,
      });
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error" + err,
    });
  }
};

exports.deleteProfile = (req, res) => {
  try {
    user_id = req.session.user_id;
    Employer.deleteProfile(user_id, (err, result) => {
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
