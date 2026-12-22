const { rateLimit } = require("express-rate-limit");
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 10, // max 10 requests per IP per window
  standardHeaders: "draft-8", // send RateLimit headers
  legacyHeaders: false, // disable old X-RateLimit-* headers
  message: {
    message: "Too many attempts. Please try again after 15 minutes.",
  },
});

module.exports = authLimiter;