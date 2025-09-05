const Client =  require('../../models/clinetModel')
const User_Auth = require('../../models/user_Auth_Model')

const getClients = async(req, res)=>{
    try{
        // console.log("hitting leadss")
          const userId = req.user.id
     const user = await User_Auth.findById(userId)

        // console.log("inisde get leads", user.company)
      
        const clients = await Client.find({companyId:user.company})
     

        res.status(200).json(clients)
    } catch(err){
res.status(500).json({error:"Server error "})
    }
}

module.exports = getClients