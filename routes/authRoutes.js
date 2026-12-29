
const express = require("express");
const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/auth");
const authLimiter = require("../middleware/rateLimiter");
const requireRole = require("../middleware/requireRole");

const router = express.Router();

router.post("/signup", authLimiter, authController.signup);
router.post("/login", authLimiter, authController.login);

router.get("/me", authMiddleware, authController.getMe);

router.patch("/me/bio", authMiddleware, authController.updateBio);

router.delete("/me", authMiddleware, authController.deleteMe);

router.get(
  "/admin/users",
  authMiddleware,
  requireRole("admin"),
  authController.getAllUsers
);

module.exports = router;
