const chatMessage = require("../../models/chatMessage")
const ChatMessage = require("../../models/chatMessage")
const User_Details = require("../../models/user_Model")
const getTicketChat = async(req, res)=>{

    try{
         const {ticketId} = req.params
    const messages = await ChatMessage.find({ticketId}).populate({path:'sender', select:'_id'})

    const enrichedMessages = await Promise.all(
        messages.map(async(msg)=>{
   const User_Info = await User_Details.findOne({userId: msg.sender._id}).select('name role imageKitImage')

   return {
    ...msg.toObject(), name:User_Info.name, role:User_Info.role, image : User_Info.imageKitImage
   }
        })
    )
 
    





    res.status(200).json(enrichedMessages)
    }
    catch(err){
        console.error(err)
     res.status(500).json({ message: "Failed to fetch chat messages." });
    }
  
}


module.exports = getTicketChat
