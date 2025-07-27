const { Server } = require("socket.io");
const create_ticketChat = require("../../backend/models/chatMessage");
const chatMessage = require("../models/chatMessage");
const chatSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173", // your frontend origin
      credentials: true
    }
  });

  io.on("connection", (socket) => {
    console.log(`📡 A user connected: ${socket.id}`);

    // Join a chatroom (based on ticketId or room name)
    socket.on("joinRoom", (ticketId) => {
      socket.join(ticketId);
      console.log(`👤 User ${socket.id} joined room ${ticketId}`);
    });
  
    // Listen for new chat messages
    socket.on("chatMessage", async({ ticketId,  chatMessage, sender, name, role, sentAt }) => {
      console.log(`💬 Message in ${ticketId}:`, chatMessage, sender);
      try{
const newMsg = await create_ticketChat.create({ticketId, chatMessage, sender})

      
      // Broadcast to everyone in the room except sender
      socket.to(ticketId).emit("newMessage", {
        ticketId,  chatMessage, sender, name, role, sentAt
      });
      }catch(err){
console.error("Failed to save message:", err);
      socket.emit('errorMessage', 'Failed to send message');
      }




    });

    socket.on("disconnect", () => {
      console.log(`❌ User disconnected: ${socket.id}`);
    });
  });
};

module.exports = chatSocket;
