const Todo_category  = require("../../models/todoCategory_Model")
const User_Auth = require("../../models/user_Auth_Model")


const Todo_Category = async(req, res)=>{
try{
      const userId = req.user.id
    //   console.log(userId)
//       const User_Details = await User_Auth.findOne({_id:userId})
// console.log("hitting category", User_Details)
}catch(err){
    console.log("register Category", err)
    return res.status(500).json({message: "Internal server error"})
}

}

module.exports = Todo_Category