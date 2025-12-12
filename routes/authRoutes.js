const express = require("express");
const router = express.Router();

const { register, login, getMe, logout } = require("../controllers/authController");
const { checkAuth } = require("../middlewares/authMiddleware");


router.post("/register", register);
router.post("/login", login);

router.get("/me", checkAuth, getMe);

router.get("/logout", logout);

module.exports = router;
