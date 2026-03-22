const Notificationsocket = (socket, io) => {
  socket.on("notification", (userId) => {
    const roomId = userId.toString();

    socket.join(roomId);
    // console.log(`📌 User ${userId} joined room with socket ID ${socket.id}`);

    // 🔹 Debug all current rooms
    // console.log("Rooms:", io.sockets.adapter.rooms);
  });

  socket.on("disconnect", () => {
    console.log(`❌ Socket uuu disconnected: ${socket.id}`);
    // console.log("Rooms after disconnect:", io.sockets.adapter.rooms);
  });
};

module.exports = Notificationsocket;
