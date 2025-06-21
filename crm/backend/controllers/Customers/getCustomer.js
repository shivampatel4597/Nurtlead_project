const Customer  = require("../../models/customer")


const getCustomer = async(req, res)=>{
    try{
const customer = await Customer.find()
  res.status(200).json(customer)
    }
    catch(err){
res.status(500).json({error:"Server error "})
    }
}

module.exports = getCustomer