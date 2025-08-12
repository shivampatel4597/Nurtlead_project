
const chatSocket = require("../config/Chatsocket");
const Notificationsocket = require("../config/Notificationsocket")
const {socketInstance} = require('../config/socketInstance')
const sockethandler = (server) => {
  const io = socketInstance(server)

   io.on("connection", (socket) => {
    //   for handling chatmessage tickets and notification 
        chatSocket(socket)
      Notificationsocket(socket,io)
    
        socket.on("disconnect", () => {
        });
      });




};

module.exports = sockethandler;
