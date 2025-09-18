const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
 userId: {
      type:  mongoose.Schema.Types.ObjectId,
      ref: "User_Auth",
      required: true,
      index: true,
    },
  otp: { type: String, required: true },
  type: { type: String, enum: ["login", "email_verification", "reset_password"], default: "login" },
  expiresAt: { type: Date, required: true },
  used: { type: Boolean, default: false },
}, { timestamps: true });

const OTP = mongoose.model("OTP", otpSchema);
module.exports = OTP;
