const Lead_Model = require('../../models/clinetModel')



const superadminAll_leads = async(req, res)=>{
    try{
const allLeads = await Lead_Model.find()
return res.status(200).json({allLeads})
    }catch(err){
  res.status(500).json({error:"Server error "})
   
}
}


module.exports = superadminAll_leads