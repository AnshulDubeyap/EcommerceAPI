const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  updateProfile,
  changePassword,
  updateUserRole,
  deleteUser
} = require("../controllers/userController");

const { checkAuth, checkRole } = require("../middlewares/authMiddleware");

// User routes
router.patch("/me", checkAuth, updateProfile);
router.patch("/me/password", checkAuth, changePassword);

// Admin routes
router.get("/", checkAuth, checkRole("Admin"), getAllUsers);
router.patch("/:id/role", checkAuth, checkRole("Admin"), updateUserRole);
router.get("/:id", checkAuth, checkRole("Admin"), getUserById);
router.delete("/:id", checkAuth, checkRole("Admin"), deleteUser);

module.exports = router;
