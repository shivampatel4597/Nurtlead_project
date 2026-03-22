// const { findByIdAndUpdate } = require("../../models/user_Auth_Model")
const user = require("../../models/user_Model")

const updateUser = async(req, res)=>{
    try{
  const updatedData = req.body
  const updateUser = await user.findByIdAndUpdate(req.params.id,{
    $set: updatedData
  },
{new : true})
  console.log(updatedData)
  res.status(201).json({updateUser})



    }
    catch(err){
 res.status(500).json({error:"update failed"})
    }
}

module.exports = updateUser
