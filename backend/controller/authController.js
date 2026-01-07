const User = require("../models/userModel");
const validator = require("validator");
const bcrypt = require("bcrypt");
const session = require("express-session");

/********************
 * ! REGISTER CONTROLLER
 ***********************/

exports.registerUser = async (req, res) => {
  try {
    let { name, username, email, password, role } = req.body;

    // role = role ? 'employer' : 'employee';

    //!----------sanitize data----------------

    name = validator.escape(validator.trim(name));
    username = validator.escape(validator.trim(username));
    email = validator.normalizeEmail(validator.trim(email));
    role = validator.escape(validator.trim(role));

    //!----------validate data------------------

    //? check all the fields have filled or not

    if (!name || !username || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Fields can't be empty",
      });
    }

    //? now check name is valid or not

    if (!validator.isAlpha(name.replace(/\s/g, ""))) {
      return res.status(400).json({
        success: false,
        message: "Invalid name - name must contain only letters(A-Z/a-z).",
      });
    }

    //? check length

    if (!validator.isLength(name, { min: 3, max: 30 })) {
      return res.status(400).json({
        success: false,
        message: "name must be between 3 and 30 character.",
      });
    }

    //? validating username

    const usernameRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d-]+$/;
    if (!usernameRegex.test(username)) {
      return res.status(400).json({
        success: false,
        message: "username - must contain letters and numbers, hyphen (-) is optional",
      });
    }

    //? check length

    if (!validator.isLength(username, { min: 5, max: 10 })) {
      return res.status(400).json({
        success: false,
        message: "username must be between 5 and 10 character.",
      });
    }

    //? now check email is valid or not

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Email formate",
      });
    }

    //? now validating password (minlen-8 , maxln-12 , alphanumeric and special character)

    if (!validator.isLength(password, { min: 8, max: 12 })) {
      return res.status(400).json({
        success: false,
        message: "password must be between 8 and 12 character.",
      });
    }

    //? check password for alphanumeric and special character
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,12}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must contain at least one letter, one number, and one special character.",
      });
    }

    //!----hash password---------

    const salt = 10; // strong password .
    const hashedPassword = await bcrypt.hash(password, salt);

    //? newUser  =  sanitized + validate + hashed password
    const newUser = { name, username, email, password: hashedPassword, role };

    //* create new user
    User.createUser(newUser, (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Internal Server Error: " + err.message,
        });
      }

      if (!result.success) return res.status(400).json(result);

      //  create session
      req.session.isAuth = true;
      req.session.user_id = result.user_id;
      req.session.username = result.username;
      req.session.role = result.role;

      // console.log(req.session);

      req.session.save((err2) => {
        if (err2) {
          return res.status(500).json({
            success: false,
            message: "Failed to registering.",
          });
        } else {
          return res.status(200).json({
            success: true,
            message: result.message,
            role: result.role,
            redirect: `/dashboard/${result.role}`,
          });
        }
      });
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error. " + err,
    });
  }
}; /**register block  end  */

/******************
 * ! LOGIN CONTROLLER
 ******************/

exports.loginUser = (req, res) => {
  try {
    let { login_id, password } = req.body;

    //!------- sanitize data--------------------
    login_id = validator.escape(validator.trim(login_id));
    password = validator.trim(password);

    //?  now check field are provided or not
    if (!login_id || !password) {
      return res.status(400).json({
        success: false,
        message: "please provide username/email and password",
      });
    }

    //? get user
    const login_credential = { login_id, password };
    User.authenticate(login_credential, async (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Internal Server Error." + err,
        });
      } else {
        // console.log(result);
        if (result.success) {
          //? set session

          req.session.isAuth = true;
          req.session.user_id = result.user_id;
          req.session.username = result.username;
          req.session.role = result.role;
      // console.log(req.session);

          req.session.save((err) => {
            if (err) {
              return res.status(500).json({
                success: false,
                message: "Failed to logged in.",
              });
            } else {
              // console.log("session login ", req.session);
              return res.status(200).json({
                success: true,
                message: result.message,
                role:result.role,
                redirect: `/dashboard/${result.role}`,
              });
            }
          });
        } else {
          return res.json(result);
        }
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Internal server error" + err,
    });
  }
}; //*login block end

/*
******************************
! ========== logout user ===================
************************************
 */

exports.logoutUser = (req, res) => {
  try {
    if (req.session) {
      req.session.destroy((err) => {
        if (err) {
          // console.log("Session destroy failed:", err);
          return res.status(500).json({
            success: false,
            message: "Failed to logout.",
          });
        }

        // Clear cookie
        res.clearCookie("user_auth");

        return res.status(200).json({
          success: true,
          message: "Logged out successfully.",
          redirectTo: "/auth/login",
        });
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "No active session found.",
        redirectTo: "/auth/login",
      });
    }
  } catch (err) {
    // console.error("Logout error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error: failed to logout.",
    });
  }
};
