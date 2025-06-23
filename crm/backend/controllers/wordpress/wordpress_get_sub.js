const SubmittedLead = require("../../models/submission")


const get_submission = async(req, res)=>{

    try{
        const submittedLeads = await SubmittedLead.find()
        res.status(200).json(submittedLeads)
    }
    catch(err){
       res.status(500).json({error:"Server error "})
    }
   

    
}

module.exports = get_submission