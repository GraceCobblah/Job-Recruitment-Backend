const express = require("express");
const router = express.Router();
const {
  postJob,
  searchJobs,
  updateJob,
  deleteJob,
  getJobById,
} = require("../controllers/jobController");

const authenticateUser = require("../middlewares/authenticateUser");
const authorizeRole = require("../middlewares/authorizeRole");

 
router.get("/search", searchJobs);

router.get("/test", (req, res) => {
  res.send("Jobs API is working!");
});

router.post(
  "/post-job",
  authenticateUser,
  authorizeRole("employer"),
  postJob
);

router.get("/:id", getJobById);

router.put(
  "/:id",
  authenticateUser,
  authorizeRole("employer"),
  updateJob
);

router.delete(
  "/:id",
  authenticateUser,
  authorizeRole("employer"),
  deleteJob
);

module.exports = router;
