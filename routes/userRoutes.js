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
router.get("/me", checkAuth, updateProfile);
router.put("/me", checkAuth, updateProfile);
router.put("/me/password", checkAuth, changePassword);

// Admin routes
router.get("/", checkAuth, checkRole("Admin"), getAllUsers);
router.get("/:id", checkAuth, checkRole("Admin"), getUserById);
router.put("/:id/role", checkAuth, checkRole("Admin"), updateUserRole);
router.delete("/:id", checkAuth, checkRole("Admin"), deleteUser);

module.exports = router;
