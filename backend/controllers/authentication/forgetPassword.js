const User_Auth_Model = require("../../models/user_Auth_Model");
const EmailPasswordReset = require("../../utils/");
const jwt = require('jsonwebtoken')
const forgotPassword = async (req, res) => {
  console.log("hitting forgot pasowrkd")
     try {
    const { email } = req.body;
console.log(email)
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Find the user
    const user = await User_Auth_Model.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }



const secret = process.env.JWT_SECRET_RESET_PASSWORD +  user.password
const resetToken = jwt.sign({id:user._id}, secret, {expiresIn:"5m"})

const resetUrl = `${process.env.VITE_FRONTEND_URL}/reset_password?id=${user._id}&token=${resetToken}`

    // Send OTP email
    await EmailPasswordReset(email, resetUrl);

    // Respond success
    return res.status(200).json({
      message: "Link sent to email. It will expire in 5 minutes.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

module.exports = forgotPassword;
