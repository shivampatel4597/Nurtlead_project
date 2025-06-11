const users = require('../../models/user_Model')


const deleteUser = async(req,res)=>{
    try{
         const id = req.params.id
const deletedUser = await users.findByIdAndDelete(id)
if(!deletedUser) return res.status(404).json({message:"user not found"})
       res.json({ message: 'User deleted successfully' });
    }
    catch(err){
         res.status(500).json({ message: 'Server error' });
    }

}

module.exports = deleteUser