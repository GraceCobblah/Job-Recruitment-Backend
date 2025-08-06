const express = require("express");
const router = express.Router();
const authenticateUser = require("../middlewares/authenticateUser");
const authorizeRole = require("../middlewares/authorizeRole");
const {
  getEmployerJobs,
  updateApplicationStatus,
  getJobApplications,
  getEmployerStats,
} = require("../controllers/employerController");

// Get all jobs posted by the employer
router.get("/jobs", authenticateUser, authorizeRole("employer"), getEmployerJobs);

// Update the status of a job application (e.g., approve/reject)
router.put(
  "/application/:applicationId/status",
  authenticateUser,
  authorizeRole("employer"),
  updateApplicationStatus
);

// Get all applications for a specific job (already implemented in application route)
router.get(
  "/applications/:jobId",
  authenticateUser,
  authorizeRole("employer"),
  getJobApplications
);

// Get employer dashboard stats
router.get("/dashboard/stats", authenticateUser, authorizeRole("employer"), getEmployerStats);

module.exports = router;
