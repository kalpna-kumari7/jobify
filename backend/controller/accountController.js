const Account = require("../models/accountModel");

exports.getInfo = (req, res) => {
   const user_id = req.session.user_id;

  if (!user_id) {
    return res
      .status(400)
      .json({ success: false, message: "User ID missing in session" });
  }

  Account.getInfo(user_id, (err, result) => {
    if (err) {
      console.error("Database Error:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database query failed" });
    }

    if (!result) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    // console.log("User Info:", result);
    return res.status(200).json({ success: true, data: result });
  });


};

exports.updateAccountInfo = (req, res) => {
  try {
    const { name, username, email } = req.body;
    const user_id = req.session.user_id;
    const formData = { user_id, name, username, email };
    Account.updateAccountInfo(formData, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "information can't updated" + err,
        });
      }
      return res.status(200).json(result);
    });
  } catch (err) {
    res.status(500).json({
      success: true,
      message: "Internal Server Error " + err,
    });
  }
};

exports.deleteAccount = (req, res) => {
  try {
    const username = req.session.username;

    if (!username) {
      return res.status(400).json({
        success: false,
        message: "User not logged in or session expired.",
      });
    }

    Account.deleteAccount(username, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Account can't be deleted" + err,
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
