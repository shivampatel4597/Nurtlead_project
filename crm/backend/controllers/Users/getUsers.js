const users = require('../../models/user_Model')


const getUsers = async(req,res)=>{
   const userId = req.user.id
    try{
             const user = await users.find({ createdBy: userId, role: "employee" });

              res.status(200).json(user)
    }
    catch(err){
    res.status(500).json({error:"server error"})
    }

}

module.exports = getUsers


