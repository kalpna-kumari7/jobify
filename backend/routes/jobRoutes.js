const express = require("express");
const router = express.Router();
const { isAuth } = require("../middleware/authMiddleware");
const upload = require("../middleware/resumeUploadMiddleware");
const checkRole = require("../middleware/checkrole");
const jobController = require("../controller/jobController");

/**
 * ==============================================
 * ! JOBS ROUTES
 * ===============================================
 */


//! <------------- job routes for employee ----------------->

router.post("/new-apply", isAuth ,  checkRole("employee") ,   jobController.newApply);
router.get("/applied-jobs", isAuth ,  checkRole("employee") ,  jobController.appliedJobs);
router.delete("/delete-applied-job/:jobId", isAuth ,  checkRole("employee") ,   jobController.deleteAppliedJob);

//! <---------- jobs routes for employer -------------------->

router.post("/new-job", isAuth ,  checkRole("employer") ,  jobController.createNewJob);
router.put("/update-job/:jobId", isAuth ,  checkRole("employer"), jobController.updateJobById);
router.delete("/delete-job/:jobId", isAuth, checkRole("employer"), jobController.deleteJobById);
router.get("/job-by-employer", isAuth, checkRole("employer"), jobController.jobByEmployer);


router.get("/applications", isAuth, checkRole("employer"), jobController.getApplicationsByEmployer);
router.get("/applications/applicant-details/:id", isAuth, checkRole("employer"), jobController.getApplicantDetails);
router.post("/applications/update-status", isAuth, checkRole("employer"), jobController.updateApplicationStatus);



//! <-------------- common routes put bottom -------------------------->
router.get("/", jobController.getAllJobs);
router.get("/:jobId", jobController.getJobById);

module.exports = router;

