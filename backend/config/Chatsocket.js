const TicketService = require("../services/ticketServices");

const Chatsocket = (socket) => {

  // 🔹 Join ticket room
  socket.on("ticket_chat_room", (ticketId) => {
    if (!ticketId) return;

    socket.join(String(ticketId));
    console.log(`📌 Socket ${socket.id} joined room ${ticketId}`);
  });

  // 🔹 Listen for incoming chat message
  socket.on("chatMessage", async (data) => {
    try {
      const { ticketId, senderId, message } = data;

      if (!ticketId || !senderId || !message) return;

      // 👉 Call service (DB save + broadcast happens there)
      await TicketService.Ticket_chats({
        ticketId,
        senderId,
        message,
      });

    } catch (error) {
      console.error("❌ chatMessage error:", error.message);
      socket.emit("errorMessage", "Failed to send message");
    }
  });

  // 🔹 Disconnect
  socket.on("disconnect", () => {
    console.log(`❌ Socket disconnected: ${socket.id}`);
  });
};

module.exports = Chatsocket;
