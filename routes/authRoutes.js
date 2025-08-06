const express = require("express");
const router = express.Router();

const { registerUser, loginUser } = require("../controllers/authController");
const { getProfile, updateProfile } = require("../controllers/userController");

const validate = require("../middlewares/validate");
const authenticateUser = require("../middlewares/authenticateUser");

const { loginSchema, registerSchema } = require("../validations/authValidation");

// Register new user
router.post("/register", validate(registerSchema), registerUser);

// Login
router.post("/login", validate(loginSchema), loginUser);

// Get logged-in user's profile
router.get("/profile", authenticateUser, getProfile);

// Update profile
router.put("/profile", authenticateUser, updateProfile);

module.exports = router;

