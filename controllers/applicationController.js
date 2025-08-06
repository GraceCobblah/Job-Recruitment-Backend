const Application = require("../models/Application"); 
const Job = require("../models/Job"); 
const cloudinary = require("../config/cloudinary"); 

exports.applyToJob = async function (req, res) {
  try {
    // File validation
    if (!req.files?.file) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    // Input validation
    const { coverLetter } = req.body;
    const jobId = req.params.jobId;
    const userId = req.user.userId;

    if (!jobId || !coverLetter) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check for existing application
    if (await Application.exists({ job: jobId, applicant: userId })) {
      return res.status(400).json({ message: "Already applied" });
    }

    
    const files = Array.isArray(req.files.file)
      ? req.files.file
      : [req.files.file];
    const uploadedDocs = [];

    for (const file of files) {
      const fileExt = file.name.split(".").pop().toLowerCase();

      
      if (!["pdf", "doc", "docx", "txt"].includes(fileExt)) {
        return res.status(400).json({
          message: "Invalid file type. Only PDF/DOC/DOCX allowed",
        });
      }

      const uploadResult = await cloudinary.uploader.upload(file.tempFilePath, {
        resource_type: "auto",
        folder: "applications",
        allowed_formats: ["pdf", "doc", "docx", "txt"],
      });

      uploadedDocs.push({
        url: uploadResult.secure_url,
        public_id: uploadResult.public_id,
        fileType: fileExt, 
      });
    }

    // Create application
    const application = await Application.create({
      job: jobId,
      applicant: userId,
      coverLetter,
      documents: uploadedDocs,
      status: "pending", // Use valid enum value
    });

    return res.status(201).json({
      success: true,
      application: {
        id: application._id,
        status: application.status,
        documents: application.documents,
      },
    });
  } catch (error) {
    console.error("Application error:", error);
    return res.status(500).json({
      success: false,
      message: "Application failed",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

exports.getJobApplications = async function (req, res) {
 
  try {
    const employerId = req.user.userId; 
    const { jobId } = req.params.jobId; 
    const filter = {}; 
    if (jobId) filter.job = jobId; 

    // Get all jobs created by the employer
    const employerJobs = await Job.find({ employer: employerId }).select("_id");
    const employerJobIds = employerJobs.map((job) => job._id.toString());

    // Find applications for these jobs
    const applications = await Application.find({
     
      ...filter,
      job: { $in: employerJobIds }, 
    })
      .populate("job", "title")
      .populate("documents.fileType") 
      .populate("applicant", "name email") 
      .populate("job.industry") 
      .select("-__v") 
      
      .sort({ createdAt: -1 }); 
    res.status(200).json({
      message: "Applications fetched", 
      count: applications.length, 
      applications, 
    });
  } catch (err) {
    console.error("Fetch applications error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getUserApplications = async function (req, res) {
  try {
    const userId = req.params.userId; 
    const applications = await Application.find({ applicant: userId }) // Find applications for the user
      .populate("applicant", "name email") 
      .populate("job", "title location")
      .populate("documents.fileType") 
      .sort({ createdAt: -1 }); 

    res.status(200).json(applications); 
  } catch (error) {
    console.error("Error fetching applications:", error);
    
    res.status(500).json({ message: "Failed to fetch applications", error });
  }
};