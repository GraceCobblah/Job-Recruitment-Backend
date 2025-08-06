const express = require("express");
const router = express.Router();

const {
  getEmployerJobs,
  getApplicationsForJob,
  updateApplicationStatus,
} = require("../controllers/employerController");

const authenticateUser = require("../middlewares/authenticateUser");
const authorizeRole = require("../middlewares/authorizeRole");

// View all jobs posted by the employer
router.get("/jobs", authenticateUser, authorizeRole("employer"), getEmployerJobs);

// View applications for a specific job
router.get("/applications/:jobId", authenticateUser, authorizeRole("employer"), getApplicationsForJob);

// Update status of a specific application
router.put(
  "/applications/status/:applicationId",
  authenticateUser,
  authorizeRole("employer"),
  updateApplicationStatus
);

module.exports = router;
