const express = require("express");
const router = express.Router();
const { isAuth } = require("../middleware/authMiddleware");
const accountController = require("../controller/accountController");

/**
 * ==============================================
 * ! ACCOUNT ROUTES (Common for Employee + Employer)
 * ===============================================
 */

router.get("/", isAuth ,  accountController.getInfo);
router.post("/update", isAuth, accountController.updateAccountInfo);
// router.post("/change-password", isAuth, accountController.changePassword);  
router.delete("/delete", isAuth, accountController.deleteAccount);

module.exports = router;
