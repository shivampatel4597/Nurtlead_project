

const webhookRespnseSocket = (socket)=>{
socket.on('webhook-response-room',(userId)=>{
    const roomId = userId

        socket.join(roomId);
    console.log(`📌 User ${userId} joined room with socket ID ${socket.id}`);
})

  socket.on("disconnect", () => {
    console.log(`❌ Socket disconnected: ${socket.id}`);
   
  });
}

module.exports = webhookRespnseSocket