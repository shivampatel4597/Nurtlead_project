const users = require('../../models/user_Model')
const user_auth = require('../../models/user_Auth_Model')

const deleteUser = async(req,res)=>{
    try{
         const id = req.params.id
    console.log(id)
         const employee = await users.findById(id) 
    
    
     //     delete auth schema
      await user_auth.findByIdAndDelete(employee.userId)
     //     delete details schema 
const deletedUser = await users.findByIdAndDelete(employee._id)
if(!deletedUser) return res.status(404).json({message:"user not found"})
       res.json({ message: 'User deleted successfully' });
    }
    catch(err){
         res.status(500).json({ message: 'Server error' });
    }

}

module.exports = deleteUser