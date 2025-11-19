// server/routes/authRoutes.js
const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  logout,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");

// REGISTER
router.post("/signup", signup);

// LOGIN
router.post("/login", login);

// LOGOUT
router.post("/logout", logout);

// FORGOT PASSWORD
router.post("/forgot-password", forgotPassword);

// RESET PASSWORD
router.post("/reset-password/:token", resetPassword);

module.exports = router;
