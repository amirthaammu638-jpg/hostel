const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Complaint = require("../models/Complaint");

// 📂 Multer Storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// ✅ POST: Create new complaint
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { studentId, title, description, category, priority } = req.body;

    if (!studentId || !title || !description || !category || !priority) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    const complaint = new Complaint({
      studentId,
      title,
      description,
      category,
      priority,
      image_url,
    });

    await complaint.save();
    res.status(201).json({ message: "Complaint submitted", complaint });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ GET: All complaints of a student
router.get("/", async (req, res) => {
  try {
    const { studentId } = req.query;
    if (!studentId) {
      return res.status(400).json({ message: "studentId is required" });
    }

    const complaints = await Complaint.find({ studentId }).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch complaints" });
  }
});

module.exports = router;
