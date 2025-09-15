const create_ticketChat = require("../../backend/models/chatMessage");
const Ticket = require("../../backend/models/ticketModel")

const Chatsocket = (socket) => {


 // Join a chatroom (based on ticketId or room name)
        socket.on("joinRoom", (ticketId) => {   
          socket.join(ticketId);
        });
      
        // Listen for new chat messages
        socket.on("chatMessage", async({ ticketId,  chatMessage, sender, image, name, role, sentAt }) => { 
          try{
            const ticketActivity  = await Ticket.findByIdAndUpdate(ticketId, {lastActivity:new Date(), status:"Open"})
    const newMsg = await create_ticketChat.create({ticketId, chatMessage, sender})
    
          
          // Broadcast to everyone in the room except sender
          socket.to(ticketId).emit("newMessage", {
            ticketId,  chatMessage, sender, name, role, sentAt,  image
          });
          }catch(err){
    console.error("Failed to save message:", err);
          socket.emit('errorMessage', 'Failed to send message');
          }
    
    
    
    
        });


    

}
module.exports = Chatsocket