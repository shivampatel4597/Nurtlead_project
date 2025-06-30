const Client =  require('../../models/clinetModel')


const getClients = async(req, res)=>{
    try{
        const userId = req.user.id
        const clients = await Client.find({_id:userId})

        res.status(200).json(clients)
    } catch(err){
res.status(500).json({error:"Server error "})
    }
}

module.exports = getClients