
const lead = require('../../models/clinetModel')
const Customer = require("../../models/customer")
const updateLead = async(req,res)=>{
    try{
        const updatedData = req.body
        console.log(updatedData)
        const Lead = await lead.findByIdAndUpdate(req.params.id, {
            $set: updatedData
        },
    {new : true})

    if(Lead.status == "converted" ){
const customerExist = await Customer.findOne({email:Lead.email})
console.log(customerExist)
if(!customerExist){

await Customer.create({
    userId:req.user.id,
    name:Lead.name,
    email:Lead.email, 
    phone:Lead.phone,
    status:Lead.status,
    priority:Lead.priority,
    note:Lead.note,
    requirement:Lead.requirement
})
}
    }

    res.status(200).json({message:"Updated succesfully"})

    }

    catch(err){
        res.status(500).json({error:"update failed"})
    }
}

module.exports = updateLead