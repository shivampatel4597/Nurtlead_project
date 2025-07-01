const SubmittedLead = require("../../models/submission")


const get_submission = async(req, res)=>{
  const userId = req.user.id

    try{
        const submittedLeads = await SubmittedLead.find({userId})

        res.status(200).json(submittedLeads)
    }
    catch(err){
       res.status(500).json({error:"Server error "})
    }
   

    
}

module.exports = get_submission