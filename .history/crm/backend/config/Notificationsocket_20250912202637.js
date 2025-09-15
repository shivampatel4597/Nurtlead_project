const Notificationsocket = (socket, io) => {
  socket.on("notification", (userId) => {
    socket.join(userId.toString());
    console.log(`📌 User ${userId} joined room`);
  });

  socket.on("disconnect", () => {
    console.log(`❌ Socket disconnected: ${socket.id}`);
  });
};

module.exports = Notificationsocket;
