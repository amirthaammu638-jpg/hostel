// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  roomNumber: { type: String, required: true },
  hostelBlock: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
}, { timestamps: true });

// 👇 IMPORTANT: must export the model correctly
module.exports = mongoose.model('User', userSchema);
