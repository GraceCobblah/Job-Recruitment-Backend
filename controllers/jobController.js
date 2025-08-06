const Job = require("../models/Job"); 

exports.postJob = async function (req, res) {
 
  try {
    const { title, description, requirements, location, industry, skills } =
      req.body;
    // Create job
    const job = await Job.create({
      
      title,
      description,
      requirements,
      location,
      industry,
      skills,
      employer: req.user.userId, 
    });

    res.status(201).json({
      // Send a response back to the client
      message: "Job posted successfully",
      job,
    });
  } catch (err) {
    console.error("Post job error:", err);
    res.status(500).json({ message: "Server error" }); // Handle server errors
  }
};

exports.searchJobs = async function (req, res) {
  try {
    const { title, location, industry, skills } = req.query; 
    // Create dynamic filter object
    const filter = {}; 

    if (title) {
      filter.title = { $regex: title, $options: "i" }; 
    }
    if (location) {
      filter.location = { $regex: location, $options: "i" }; 
    }
    if (industry) {
      filter.industry = { $regex: industry, $options: "i" }; 
    }
    if (skills) {
      
      const skillsArray = skills 
        .split(",") 
        .filter((skill) => skill.trim() !== "") 
        .map((skill) => skill.trim().toLowerCase()); s
      filter.skills = { $in: skillsArray }; 
    }

    const jobs = await Job.find(filter).populate("employer", "name email"); 

    res.status(200).json({
      
      message: "Jobs fetched successfully",
      count: jobs.length,
      jobs,
    });
  } catch (err) {
    console.error("Job search error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id); // Find a job by its ID
    // using the Job model's findById method
    if (!job) {
      // Check if the job exists
      return res.status(404).json({ message: "Job not found" });
    }
    res.status(200).json(job);
  } catch (error) {
    console.log("Error fetching job:", error); // Log the error details for debugging
    res.status(500).json({ message: "Server Error" });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const { title, description, requirements, location, industry, skills } =
      req.body;
    const job = await Job.findById(req.params.id);

    // Check if job exists
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Check if the user is the employer who created the job
    if (job.employer.toString() !== req.user.userId) {
      return res
        .status(403)
        .json({ message: "Access denied. You can only update your own jobs." });
    }

    // Update job
    // Only update fields that are provided
    if (req.body.title) job.title = req.body.title;
    if (req.body.description) job.description = req.body.description;
    if (req.body.requirements) job.requirements = req.body.requirements;
    if (req.body.location) job.location = req.body.location;
    if (req.body.industry) job.industry = req.body.industry;
    if (req.body.skills) job.skills = req.body.skills;

    const updatedJob = await job.save();
    res
      .status(200)
      .json({ success: true, message: "Job updated successfully", updatedJob });
  } catch (error) {
    console.error("Error updating job:", error); // Log the error details for debugging
    return res
      .status(500)
      .json({ success: false, message: "Server Error", error: error.message });
  }
};


exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    // Check if job exists
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Check if the user is the employer who created the job
    if (job.employer.toString() !== req.user.userId) {
      return res
        .status(403)
        .json({ message: "Access denied. You can only delete your own jobs." });
    }

    await job.deleteOne(); 
    res.status(200).json({ message: "Job deleted successfully" });
  } catch (error) {
    console.error("Error deleting job:", error); 
    return res
      .status(500)
      .json({ success: false, message: "Server Error", error: error.message });
  }
};