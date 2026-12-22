const express = require("express");
const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/auth");
const authLimiter = require("../middleware/rateLimiter");

const router = express.Router();

router.post("/signup", authLimiter, authController.signup);
router.post("/login", authLimiter, authController.login);
router.get("/me", authMiddleware, authController.getMe);
router.post("/change-password", authMiddleware, authController.changePassword);
router.delete("/me", authMiddleware, authController.deleteMe);

module.exports = router;