const User_Auth_Model = require("../../models/user_Auth_Model");
const crypto = require("crypto");
const Reset_Token_Model = require("../../models/passwordResetToken");
const EmailPasswordReset = require("../../services/EmailPassword_Reset");
const jwt = require('jsonwebtoken')
const forgotPassword = async (req, res) => {
     try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Find the user
    const user = await User_Auth_Model.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Generate a 6-digit OTP
    // const otp = crypto.randomInt(100000, 999999).toString();

const secret = process.env.JWT_SECRET_RESET_PASSWORD +  user.password
const resetToken = jwt.sign({id:user._id}, secret, {expiresIn:"5m"})

    // Save OTP in database with expiration (10 minutes)
    const result = await Reset_Token_Model.create({
      userId: user._id,
      type: "reset_password",
      resetToken,
    });

const resetUrl = `${process.env.VITE_FRONTEND_URL}/api/auth/reset_password?id=${user._id}&token=${resetToken}`

    // Send OTP email
    await EmailPasswordReset(email, resetUrl);

    // Respond success
    return res.status(200).json({
      message: "resetlink sent to email. It will expire in 5 minutes.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

module.exports = forgotPassword;
