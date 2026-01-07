const express = require("express");
const router = express.Router();
// const dashboardController = require("../controller/dashboardController");
const { isAuth } = require("../middleware/authMiddleware");
const {upload ,  uploadProfile} = require("../middleware/resumeUploadMiddleware");
const checkRole = require("../middleware/checkrole");
const employeeController = require("../controller/employeeController");
const employerController = require("../controller/employerController");


//

/**
 * ===========================================================
 * ! Employee ROUTES
 * ? dashboard 
 * ? profile - update delete
 * ? account -  update delete 
 * ? change password - yes
 * ? job - apply ,view status (accept/reject) ,  also see applied jobs
 * ? filter job - yes , 
 * ? 
 * ============================================================
 */


//!<---------------- profile related action routes ----------------------------->

router.get("/employee", isAuth, checkRole("employee"), employeeController.getProfile);
router.post("/employee/update-profile", isAuth, checkRole("employee"), employeeController.updateProfile); // update and insert 
router.post("/employee/delete-profile", isAuth, checkRole("employee"), employeeController.deleteProfile);

//!<---------------- skill related action routes ----------------------------->

router.get("/employee/get-skills", isAuth, checkRole("employee"), employeeController.getSkills); 
router.post("/employee/add-skill", isAuth, checkRole("employee"), employeeController.addSkill); //update and insert 
router.delete("/employee/delete-skill", isAuth, checkRole("employee"), employeeController.deleteSkill);

//!<---------------- education  related action routes ----------------------------->

router.get("/employee/get-education", isAuth, checkRole("employee"), employeeController.getEducation); 

router.post("/employee/add-education", isAuth, checkRole("employee"), employeeController.addEducation); //update and insert
router.delete("/employee/delete-education", isAuth, checkRole("employee"), employeeController.deleteEducation); 


//!<---------------- resume related action routes ----------------------------->

router.get("/employee/get-resume", isAuth, checkRole("employee"), employeeController.viewResume )
router.post("/employee/upload-resume", isAuth, checkRole("employee"),upload.single('resume'), employeeController.uploadResume);
router.delete("/employee/delete-resume", isAuth, checkRole("employee"),  employeeController.deleteResume);

//!<---------------- update user profile image routs ------------------------------>

router.post("/employee/change-profileImage" ,isAuth, checkRole("employee"), uploadProfile.single("profileImage"),  employeeController.changeProfileImage)



/**
 * ===========================================================
 * ! EMPLOYER  ROUTES
 * ? dashboard 
 * ? profile - update delete
 * ? account -  update delete 
 * ? change password - yes
 * ? job - add ,update , delete
 * ? application -  view , accept/reject , 
 * ? 
 * ============================================================
 */


//!<---------------- profile  related action routes ----------------------------->

router.get("/employer", isAuth, checkRole("employer"), employerController.getProfile);
router.post("/employer/update-profile", isAuth, checkRole("employer"), employerController.updateProfile);
router.post("/employer/delete-profile", isAuth, checkRole("employer"), employerController.deleteProfile);


module.exports = router;
