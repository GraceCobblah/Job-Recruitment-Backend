const mongoose = require("mongoose"); 

const applicationSchema = new mongoose.Schema( 
  {
    job: {
      
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job", 
      required: true,
    },
    applicant: {
      
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true,
    },
    coverLetter: {
      // Cover letter provided by the applicant
      type: String,
      required: true,
    },
    documents: [
      {
        url: { type: String, required: true },
        public_id: { type: String, required: true },
        fileType: {
          type: String,
          enum: ["pdf", "doc", "docx", "txt"], 
          required: true,
        },
      },
    ],
    status: {
      type: String,
      enum: ["pending", "reviewed", "accepted", "rejected"], 
      default: "pending",
    },
  },
  { timestamps: true } 
);

module.exports = mongoose.model("Application", applicationSchema); 