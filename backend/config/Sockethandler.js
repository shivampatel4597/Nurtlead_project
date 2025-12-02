
  const chatSocket = require("../config/Chatsocket");
  const Notificationsocket = require("../config/Notificationsocket")
  const webhookResponseSocket = require("../config/WebhookResponseSocket")
  const {socketInstance} = require('../config/socketInstance')
  const sockethandler = (server) => {
    const io = socketInstance(server)

    io.on("connection", (socket) => {
      //   for handling chatmessage tickets and notification 
          chatSocket(socket)
        // Notificationsocket(socket,io)
            webhookResponseSocket(socket)
          socket.on("disconnect", () => {
          });
        });




  };

  module.exports = sockethandler;
