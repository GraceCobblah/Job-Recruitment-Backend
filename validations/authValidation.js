const Joi = require("joi"); // Import Joi for validation

const registerSchema = Joi.object({
  

  name: Joi.string().min(2).max(50).required(), // Validate name with minimum length of 2 and maximum length of 50 characters
  email: Joi.string().email().required(), // Validate email format
  password: Joi.string().min(8).required(), // Validate password with minimum length of 8 characters
  role: Joi.string().valid("seeker", "employer").required(), // Validate role as either "seeker" or "employer"
  dateOfBirth: Joi.date().required(), // Validate date of birth as a date
});

const loginSchema = Joi.object({
  
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
});

module.exports = { registerSchema, loginSchema }; 