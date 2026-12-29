
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

async function signup(req, res) {
  try {
    const username = req.body.username;
    const password = req.body.password;
    const email = req.body.email;

    if (!username || !password || !email) {
      return res
        .status(400)
        .json({ message: "Username, email and password are required" });
    }

    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      typeof email !== "string"
    ) {
      return res
        .status(400)
        .json({ message: "Username, email and password must be text" });
    }

    const trimusername = username.trim();
    const trimEmail = email.trim().toLowerCase();

    if (!/^[^\s]{3,}$/.test(trimusername) || password.length < 6) {
      return res.status(400).json({
        message: "Invalid username or password.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimEmail)) {
      return res.status(400).json({
        message: "Invalid email address.",
      });
    }

    const existingUser = await User.findOne({ username: trimusername });
    const existingEmail = await User.findOne({ email: trimEmail });

    if (existingUser || existingEmail) {
      return res.status(409).json({
        message: "Username or Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      username: trimusername,
      password: hashedPassword,
      email: trimEmail,
    });

    const token = jwt.sign(
      { userId: user._id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(201).json({
      message: "Account created",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
      token: token,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
}

async function login(req, res) {
  try {
    const username = req.body.username;
    const email = req.body.email;
    const password = req.body.password;

    const loginInput = username ?? email;

    if (typeof loginInput !== "string" || typeof password !== "string") {
      return res.status(400).json({
        message: "Username/email and password must be text",
      });
    }

    const trimmedInput = loginInput.trim();

    if (!trimmedInput || !password) {
      return res.status(400).json({
        message: "Username/email and password are required",
      });
    }

    const user = await User.findOne({
      $or: [
        { username: trimmedInput },
        { email: trimmedInput.toLowerCase() },
      ],
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid username/email or password",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid username/email or password",
      });
    }

    const token = jwt.sign(
      { userId: user._id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      message: "Logged in",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
      token: token,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
}

async function getMe(req, res) {
  const userId = req.user._id;
  const user = await User.findById(userId);
  user.password = undefined;

  res.json({
    user: user
  });
}

async function deleteMe(req, res) {
  try {
    const deletedUser = await User.findByIdAndDelete(req.user.userId);

    if (!deletedUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.json({
      message: "Account deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}

async function updateBio(req, res) {
  try {
    const bio = req.body.bio;

    if (typeof bio !== "string" || bio.length > 150) {
      return res.status(400).json({
        message: "bio must be text with 150 characters or fewer",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { bio: bio },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({
      username: user.username,
      bio: user.bio,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
}

async function getAllUsers(req, res) {
  try {
    const users = await User.find().select("-password");

    return res.json({
      users: users,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
}

module.exports = {
  signup: signup,
  login: login,
  getMe: getMe,
  updateBio: updateBio,
  deleteMe: deleteMe,
  getAllUsers: getAllUsers,
};