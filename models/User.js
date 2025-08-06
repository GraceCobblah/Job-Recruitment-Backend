const mongoose = require("mongoose"); 

const userSchema = new mongoose.Schema({
  // Field to store the name of the user
  name: {
    type: String,
    required: true, // Name is required
    trim: true, 
  },

  // Field to store the dateOfBirth of the user
  dateOfBirth: {
    type: Date,
    required: true, // Date of birth is required
    validate: {
      validator: (value) => {
        return value <= Date.now(); // Ensure date of birth is in the past
      },
      message: (props) =>
        `${props.value} is not a valid date of birth! Date of birth must be in the past.`, // Error message if validation fails
    },
  },

  // Field to store the email of the user
  email: {
    type: String,
    required: true, 
    unique: true, 
    lowercase: true, 
    trim: true, 
    validate: {
      // Custom validation for email format
      validator: (value) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); 
      },
    },
    message: (props) => `${props.value} is not a valid email!`, // Error message if validation fails
  },

  // Field to store the password of the user
  password: {
    type: String,
    required: true,
    select: false, 
    validate: {
      // Custom validation for password length and complexity
      validator: (value) => {
        return /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/.test(value); 
      },
      // Error message if validation fails
      message: (props) =>
        `${props.value} is not a valid password! Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one number.`,
    },
  },

  // Field to store the role of the user
  role: {
    type: String,
    enum: ["seeker", "employer"], // Possible values for the role field
    default: "seeker", // Default value is "seeker"
  },

  // Field to store the creation date
  createdAt: {
    type: Date, 
    default: Date.now, 
    immutable: true, 
  },
});

const User = mongoose.model("User", userSchema); 
module.exports = User; 
