require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const healthRoutes = require("./routes/healthRoutes");
const errorHandler = require("./middleware/errorsHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", function (req, res) {
  res.json({ message: "WebOS Backend API is running" });
});

app.get("/favicon.ico", function (req, res) {
  res.status(204).end();
});

app.use("/", authRoutes);
app.use("/", healthRoutes);

app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});
app.use(errorHandler);

connectDB();

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log("Server running on http://localhost:" + port);
});
