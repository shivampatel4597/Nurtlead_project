const mongoose = require('mongoose')


const chatTicketMessageSchema = new mongoose.Schema(
    {
     ticketId:{type:mongoose.Schema.Types.ObjectId, ref:"Ticket", required:true},
     sender:{
        type:mongoose.Schema.Types.ObjectId, ref:"User_Auth", required:true
     },
     chatMessage:{type:String, required:true},     
    sentAt: {
    type: Date,
    default: Date.now // backend timestamp when saved
  }
},{
    timestamps:true
})

module.exports = mongoose.model('chatMessage',chatTicketMessageSchema)