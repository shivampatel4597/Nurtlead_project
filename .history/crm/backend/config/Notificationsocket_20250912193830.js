
const Notificationsocket = (socket,io)=>{

 socket.on("notification",(userId)=>{
  socket.join(userId)
   console.log(`📌 User ${userId} joined room`);
 })



}


module.exports = Notificationsocket