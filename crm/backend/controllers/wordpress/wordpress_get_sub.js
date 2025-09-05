const SubmittedLead = require("../../models/submission")
const User_Auth = require("../../models/user_Auth_Model")

const get_submission = async(req, res)=>{
  const userId = req.user.id
  const user = await User_Auth.findById({_id:userId})
// console.log(user.company)
    try{
        const submittedLeads = await SubmittedLead.find({companyId: user.company})
  // console.log(submittedLeads,"submitt leads")
        res.status(200).json(submittedLeads)
    }
    catch(err){
       res.status(500).json({error:"Server error "})
    }
   

    
}

module.exports = get_submission