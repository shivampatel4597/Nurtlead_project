const User_Auth_Model = require("../../models/user_Auth_Model")
// const resetPassword_Model = require("../../models/passwordResetToken")
const jwt = require("jsonwebtoken")
const bcrypt = require('bcrypt');

const resetPassword = async(req, res)=>{
    const {id, token} = req.query;
    const {resetPassword} = req.body
    // console.log(id, token)

try{
const user = await User_Auth_Model.findById(id);

console.log("User is", user)

if (!user) {
      return res.status(400).json({ message: "User not exists!" });
    }

    // const tokenModel = await resetPassword_Model.findOne({userId:id})
    // console.log("token model", tokenModel)
  const secret = process.env.JWT_SECRET_RESET_PASSWORD +  user.password 
     const verify = jwt.verify(token, user.password)
  console.log("value of verify", verify)
     const hashedPassword = await bcrypt.hash(resetPassword, 10)
     await User_Auth_Model.updateOne(
        {_id:id}, { $set:{
            password:hashedPassword
        }}
     )

     await User_Auth_Model.save()
       res.status(200).json({message:"Password has been reset"})
}catch(err){
    res.status(500).json({message:"Something went wrong"})
}


}

module.exports = resetPassword