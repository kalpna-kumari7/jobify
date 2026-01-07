const db = require("../config/db");

const Employer = {
  /**
   * ====================================================
   * ! GET EMPLOYER PROFILE
   * ===================================================
   */

  getProfile: (username, dbres) => {
    try {
      // console.log(username);

      const sql = `SELECT u.name , u.username , u.email ,e.company_email , e.company_phone ,  e.company_name ,  e.website , e.industry , e.company_size ,  e.founded_year, e.headquarters  ,  e.branches , e.location , e.description , e.contact_person FROM user  AS u LEFT JOIN employer_profile AS e ON u.id  =  e.user_id WHERE u.username  = ? `;

      db.query(sql, [username], (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        return dbres(null, {
          // success: true,
          // message: "Employer profile fetched successfully.",

          // name: result[0].name || "",
          // username: result[0].username || "",
          // email: result[0].email || "",
          company_email: result[0].company_email || "",
          company_phone: result[0].company_phone || "",
          company_name: result[0].company_name || "",
          website: result[0].website || "",
          industry: result[0].industry || "",
          company_size: result[0].company_size || "",
          founded_year: result[0].founded_year || "",
          headquarters: result[0].headquarters || "",
          branches: result[0].branches || "",
          location: result[0].location || "",
          description: result[0].description || "",
          contact_person: result[0].contact_person || "",
        });
      });
    } catch (err) {
      return dbres(err, null);
    }
  },

  /**
   * ====================================================
   * ! UPDATE  EMPLOYER PROFILE
   * ===================================================
   */

  updateProfile: (user_id, formData, dbres) => {
    try {
      // Destructuring
      const {
        company_email,
        company_phone,
        company_name,
        website,
        industry,
        company_size,
        founded_year,
        headquarters,
        branches,
        location,
        description,
        contact_person,
      } = formData;

      const sql = `
  INSERT INTO employer_profile (
    user_id,
    company_email,
    company_phone,
    company_name,
    website,
    industry,
    company_size,
    founded_year,
    headquarters,
    branches,
    location,
    description,
    contact_person
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON DUPLICATE KEY UPDATE
    company_email = VALUES(company_email),
    company_phone = VALUES(company_phone),
    company_name = VALUES(company_name),
    website = VALUES(website),
    industry = VALUES(industry),
    company_size = VALUES(company_size),
    founded_year = VALUES(founded_year),
    headquarters = VALUES(headquarters),
    branches = VALUES(branches),
    location = VALUES(location),
    description = VALUES(description),
    contact_person = VALUES(contact_person);
`;

      const values = [
        user_id,
        company_email,
        company_phone,
        company_name,
        website,
        industry,
        company_size,
        founded_year,
        headquarters,
        branches,
        location,
        description,
        contact_person,
      ];

      db.query(sql, values, (err, result) => {
        if (err) {
          return dbres(err, null);
        }

        return dbres(null, {
          success: true,
          message: "Profile Updated Successfully.",
        });
      });
    } catch (err) {
      return dbres(err, null);
    }
  },

  /**
   * ====================================================
   * ! DELETE  EMPLOYER PROFILE
   * ===================================================
   */

  deleteProfile: (user_id, dbres) => {
    try {
      sql = "DELETE FROM employer_profile WHERE user_id = ? ";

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


};

module.exports = Employer;
