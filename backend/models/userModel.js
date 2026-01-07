const db = require("../config/db");
const validator = require("validator");
const bcrypt = require("bcrypt");

const User = {
  //!============ creating new user===============================

  createUser: (data, dbres) => {
    try {
      const { name, username, email, password, role } = data; //* destructure data

      sql_isUser = "SELECT * FROM user WHERE email = ? OR   username = ? ";
      db.query(sql_isUser, [email, username], (err, result) => {
        if (err) {
          console.error("db error: ", err);
          return dbres(err, null);
        }

        //? ============== check user exist or not ===================⁡
        if (result.length > 0) {
          //? user already exist
          return dbres(null, {
            success: false,
            message: "user already exist.",
          });
        }

        //? if user does not exist then insert------------------------
        const insertSql =
          "INSERT INTO user(name, username, email, password, role)VALUES(?,?,?,?,?)";
        db.query(insertSql, [name, username, email, password, role], (err2, result2) => {
          if (err2) {
            return dbres(err, null);
          }

          //?--------------- if success----------------------
         return  dbres(null, {
           success: true,
           user_id: result2.insertId,
            username,
            role,
            message: "Thanks For Registering.",
          });
        });
      });
    } catch (err) {
      dbres(err, null);
    }
  }, // creation code end

  //!============ authenticate / login user ===============================
  authenticate: (login_credential, dbres) => {
    try {
      const { login_id, password } = login_credential;

      let checkUser = "SELECT * FROM user WHERE ";
      //? check login_id is username or email

      if (validator.isEmail(login_id)) {
        checkUser += "email =  ? ";
      } else {
        checkUser += "username = ? ";
      }

      db.query(checkUser, [login_id], async (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        //? check user exit or not----------------
        if (result.length === 0) {
          return dbres(null, {
            success: false,
            message: "User not Found",
          });
        }

        //? if user exist then match password-------------------
        const isMatched = await bcrypt.compare(password, result[0].password);
        if (!isMatched) {
          return dbres(null, {
            success: false,
            message: "incorrect Password.",
          });
        }
        //? login success-----------------------
        return dbres(null, {
          success: true,
          username: result[0].username,
          user_id: result[0].id,
          role: result[0].role,
          message: "Logged In Successfully",
        });
      });
    } catch (err) {
      return dbres(err, null);
    }
  },

  //!============ forget password user pending ===============================
};

module.exports = User;
