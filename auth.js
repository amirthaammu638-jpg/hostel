const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  try {
    const { email, password, fullName, roomNumber, hostelBlock, phoneNumber } = req.body;
    const existing = await User.findOne({ email });

    if (existing) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const newUser = new User({
      email,
      password: hashed,
      fullName,
      roomNumber,
      hostelBlock,
      phoneNumber,
      role: "student",
    });

    await newUser.save();
    res.json({ success: true, message: "Registered successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: "Invalid password" });

    res.json({ success: true, message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/check", (req, res) => {
  res.json({ success: true, message: "Auth check working fine" });
});

module.exports = router;
