const Job = require("../models/Job");
const Application = require("../models/Application");

exports.getEmployerJobs = async (req, res) => {
  try {
    const employerId = req.user.userId;

    const jobs = await Job.find({ employer: employerId }).sort({ createdAt: -1 });
    res.status(200).json({ message: "Jobs retrieved", jobs });
  } catch (error) {
    console.error("Error fetching employer jobs:", error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getApplicationsForJob = async (req, res) => {
  try {
    const employerId = req.user.userId;
    const jobId = req.params.jobId;

    const job = await Job.findOne({ _id: jobId, employer: employerId });
    if (!job) {
      return res.status(404).json({ message: "Job not found or unauthorized" });
    }

    const applications = await Application.find({ job: jobId })
      .populate("applicant", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({ message: "Applications retrieved", applications });
  } catch (error) {
    console.error("Error fetching job applications:", error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateApplicationStatus = async (req, res) => {
  try {
    const employerId = req.user.userId;
    const { applicationId } = req.params;
    const { status } = req.body;

    const application = await Application.findById(applicationId).populate("job");

    if (!application || application.job.employer.toString() !== employerId) {
      return res.status(403).json({ message: "Unauthorized or application not found" });
    }

    application.status = status;
    await application.save();

    res.status(200).json({ message: "Application status updated", application });
  } catch (error) {
    console.error("Error updating application status:", error);
    res.status(500).json({ message: "Server error" });
  }
};
