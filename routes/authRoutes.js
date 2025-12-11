const express = require("express");
const router = express.Router();

const { register, login, getMe, logout } = require("../controllers/authController");
const { checkAuth } = require("../middlewares/authMiddleware");

// Public routes
router.post("/register", register);
router.post("/login", login);

// Protected route — only logged-in users can access
router.get("/me", checkAuth, getMe);

// Logout
router.get("/logout", logout);

module.exports = router;
