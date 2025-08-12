
const Notificationsocket = (socket,io)=>{

 socket.on("notification",(userId)=>{
  socket.join(userId)
 })



}


module.exports = Notificationsocket