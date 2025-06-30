const Customer  = require("../../models/customer")


const getCustomer = async(req, res)=>{
    try{
        const userId = req.user.id
const customer = await Customer.find({userId})
  res.status(200).json(customer)
    }
    catch(err){
res.status(500).json({error:"Server error "})
    }
}

module.exports = getCustomer