

const mongoose = require("mongoose");

const passwordReset = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User_Auth",
    required: true,
    index: true, // Existing index
  },
  otp: { type: String, required: true },
  type: {
    type: String,
    enum: ["login", "email_verification", "reset_password"],
    default: "login",
  },
  createdAt: {
    type: Date,
  default:Date.now(),
  expires:300  // TTL index: expires in 120 seconds (2 minutes)
  },
  used: { type: Boolean, default: false },
});

// Create a compound index for userId and type
otpSchema.index({ userId: 1, type: 1 });

const OTP = mongoose.model("Password_Reset", passwordReset);
module.exports = OTP;