
const Notificationsocket = (socket,io)=>{

 socket.on("notification",(userId)=>{
  socket.join(userId)
        console.log(`👤 User ${socket.id} joined notification room ${userId}`);
 })



}


module.exports = Notificationsocket