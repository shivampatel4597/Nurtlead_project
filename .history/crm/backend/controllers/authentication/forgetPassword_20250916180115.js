const User_Auth_Model = require("../../models/user_Auth_Model")


const forgotPassword = async(req, res)=>{
const {email} = req.body
const user = await User_Auth_Model.findOne({email})

if(!user){
    return
}
}

module.exports = forgotPassword