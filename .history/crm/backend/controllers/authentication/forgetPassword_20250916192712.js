const User_Auth_Model = require("../../models/user_Auth_Model")
const crypto = require('crypto')
const otpModel = require("../../models/otpModel")
const EmailPasswordReset = require("../../services/EmailPassword_Reset")
const forgotPassword = async(req, res)=>{
   
const {email} = req.body
const user = await User_Auth_Model.findOne({email})

if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const otp = crypto.randomInt(100000, 999999).toString();
const result=  await otpModel.create({userId:user._id, type:"reset_password", otp})
console.log("result is", result)

//   send email otp
await EmailPasswordReset(email, otp)
}

module.exports = forgotPassword