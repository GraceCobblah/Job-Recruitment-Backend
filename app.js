const express = require("express"); 
const mongoose = require("mongoose"); 
const cors = require("cors"); 
const dotenv = require("dotenv").config(); 
const authRoutes = require("./routes/authRoutes"); 
const jobRoutes = require("./routes/jobRoutes"); 
const applicationRoutes = require("./routes/applicationRoutes"); 
const helmet = require("helmet"); 
const rateLimit = require("express-rate-limit"); 
const app = express(); 
const errorHandler = require("./middlewares/errorHandler"); 
const fileUpload = require("express-fileupload");
const fallbackHandler = require("./middlewares/Fallback_Handler"); 

const limiter = rateLimit({
 
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  message: "Too many requests. Please try again later.",
});

// Middleware to incoming JSON requests
app.use(express.json()); 
app.use(
  cors({
     
    origin: "*", 
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE", 
    preflightContinue: false, 
    optionsSuccessStatus: 204, 
    credentials: true, 
  })
);
app.use(
  fileUpload({
    useTempFiles: true,  
    tempFileDir: "/tmp/", 
    limits: { fileSize: 5 * 1024 * 1024 }, 
    abortOnLimit: true, 
  })
);
app.use("/api/auth", authRoutes); 
app.use("/api/jobs", jobRoutes); 
app.use("/api", applicationRoutes); 
app.use(fallbackHandler); 
app.use(helmet()); 
app.use(limiter); 
app.use(errorHandler); 

module.exports = app; 