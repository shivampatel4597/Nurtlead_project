const mongoose = require("mongoose");

const passwordReset = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User_Auth",
    required: true,
    index: true, // Existing index
  },
  resetToken: { type: String, required: true },
  type: {
    type: String,
    enum: ["login", "email_verification", "reset_password"],
    default: "login",
  },
 
  used: { type: Boolean, default: false },
});

// Create a compound index for userId and type
passwordReset.index({ userId: 1, type: 1 });


module.exports = mongoose.model("Password_Reset", passwordReset);