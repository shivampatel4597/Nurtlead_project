
const submissions = require("../../models/submission")
const Customer = require("../../models/customer")


const update_sub = async(req,res)=>{
    console.log("reaching inside update controller")
    try{
  
        const updatedData = req.body
        console.log(updatedData)
        const Submission = await submissions.findByIdAndUpdate(req.params.id, {
            $set: updatedData
        },
    {new : true})

    if(Submission.status == "converted" ){
const customerExist = await Customer.findOne({email:Submission.email})
if(!customerExist){
await Customer.create({
 userId :Submission.userId,
    name:Submission.name,
    email:Submission.email, 
    phone:Submission.phone,
    status:Submission.status,
    priority:Submission.priority,
    note:Submission.note,
    requirement:Submission.requirement
})
}
    }

    res.status(200).json({message:"Updated succesfully"})

    }

    catch(err){
        res.status(500).json({error:"update failed"})
    }
}

module.exports = update_sub