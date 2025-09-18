const User_Auth_Model = require("../../models/user_Auth_Model")
const jwt = require("jsonwebtoken")
const bcrypt = require('bcrypt');

const passwordResetController.js = async(req, res)=>{
    const {id, token} = req.query;
    const {resetPassword} = req.body
console.log(id)

try{
const user = await User_Auth_Model.findById(id);



if (!user) {
      return res.status(400).json({ message: "User not exists!" });
    }

  const secret = process.env.JWT_SECRET_RESET_PASSWORD +  user.password 
  console.log(secret)
//  IN Case token expired handling
let decoded;

try{
  decoded = jwt.verify(token, secret)
}catch(error){
   return res.status(401).json({ message: "Reset link has expired. Please request a new one." });
}

 
  console.log("value of verify", verify)
     const hashedPassword = await bcrypt.hash(resetPassword, 10)
   const check =   await User_Auth_Model.updateOne(
        {_id:id}, { $set:{
            password:hashedPassword
        }}
     )
console.log(check)

       res.status(200).json({message:"Password has been reset"})
}catch(err){
    res.status(500).json({message:"Something went wrong"})
}


}

module.exports = passwordResetController