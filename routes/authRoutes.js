
const express = require("express");
const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/auth");
const authLimiter = require("../middleware/rateLimiter");
console.log("authMiddleware:", typeof authMiddleware);
console.log("deleteMe:", typeof authController.deleteMe);
const router = express.Router();

router.post("/signup", authLimiter, authController.signup);
router.post("/login", authLimiter, authController.login);
router.get("/me", authMiddleware, authController.getMe);
router.delete("/me", authMiddleware, authController.deleteMe);

module.exports = router;
