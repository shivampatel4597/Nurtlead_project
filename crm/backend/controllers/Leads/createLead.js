const Client =  require('../../models/clinetModel')
const User_Auth = require('../../models/user_Auth_Model')


const createClient = async(req,res)=>{

    try{
       const user = await User_Auth.findById(req.user.id)
 
           const {name, email, phone, note, priority, status, requirement} = req.body
     
          const newLead = new Client({userId:req.user.id,companyId:user.company,name, email, phone, note, priority, status, requirement})
            await newLead.save()
            res.status(200).send("OK")
    }
  catch(err){
      res.status(500).json({
            message: "error saving client",
            error: err.message
        })
  }
}

module.exports = createClient