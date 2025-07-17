const Customer  = require("../../models/customer")
const User_Auth = require('../../models/user_Auth_Model')

const getCustomer = async(req, res)=>{
    try{
           const userId = req.user.id
             const user = await User_Auth.findById(userId)
     
const customer = await Customer.find({companyId:user.company})
  res.status(200).json(customer)
    }
    catch(err){
res.status(500).json({error:"Server error "})
    }
}

module.exports = getCustomer