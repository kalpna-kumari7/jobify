const db = require("../config/db");
const Account = {
  getInfo: (user_id, dbres) => {
    try {
      const sql = "SELECT name, username, email, role FROM user WHERE id = ?";
      db.query(sql, [user_id], (err, result) => {
        if (err) return dbres(err, null);

        if (result.length > 0) {
          return dbres(null, result[0]);
        } else {
          return dbres(null, null); // return null when no user found
        }
      });
    } catch (err) {
      return dbres(err, null);
    }
  },

  /**
   * ====================================================
   * !  UPDATE EMPLOYER ACCOUNT INFO
   * ===================================================
   */
  updateAccountInfo: (formData, dbres) => {
    try {
      const { user_id, name, username, email } = formData;

      const sql = `
      UPDATE user
      SET name = ?, username = ?, email = ?
      WHERE id = ?
    `;

      db.query(sql, [name, username, email, user_id], (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        if (result.affectedRows === 0) {
          return dbres(null, {
            success: false,
            message: "No user found to update.",
          });
        }

        return dbres(null, {
          success: true,
          message: "Account information updated successfully.",
        });
      });
    } catch (err) {
      return dbres(err, null);
    }
  },

  /**
   * ====================================================
   * !  DELETE EMPLOYER ACCOUNT INFO
   * ===================================================
   */

  deleteAccount: (username, dbres) => {
    try {
      const sql = "DELETE FROM user WHERE username  = ?";
      db.query(sql, [username], (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        if (result.affectedRows > 0) {
          // Account deleted
          return dbres(null, {
            success: true,
            message: "Account deleted successfully.",
          });
        } else {
          // No user found
          return dbres(null, {
            success: false,
            message: "No account found with this username.",
          });
        }
      });
    } catch (err) {
      return dbres(err, null);
    }
  },
};

module.exports = Account;
