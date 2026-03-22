const { Server } = require("socket.io");

let ioInstance = null;

function socketInstance(httpServer) {
  console.log("🔌 Initializing Socket.IO with origin:", process.env.VITE_FRONTEND_URL);
  
  if (!ioInstance) {
    ioInstance = new Server(httpServer, {
      cors: {
        origin: process.env.BACKEND_URL,
        methods: ["GET", "POST"],
        credentials: true
      },
      path: "/socket.io",
      transports: ["websocket"],
      pingTimeout: 60000,
      pingInterval: 25000,
    });

    ioInstance.on("connection", (socket) => {
      console.log("✅ Client connected:", socket.id);
      console.log("🔗 Transport:", socket.conn.transport.name);
      console.log("👥 Total clients:", ioInstance.engine.clientsCount);

      socket.on("message", (data) => {
        console.log("📨 Message from", socket.id, ":", data);
        socket.emit("message", { echo: data });
      });

      socket.on("disconnect", (reason) => {
        console.log("❌ Client disconnected:", socket.id, "| Reason:", reason);
        console.log("👥 Remaining clients:", ioInstance.engine.clientsCount);
      });

      socket.on("error", (error) => {
        console.error("❌ Socket error:", socket.id, error);
      });
    });

    ioInstance.engine.on("connection_error", (err) => {
      console.error("❌ Connection error:", err.req, err.code, err.message, err.context);
    });

    console.log("✅ Socket.IO server initialized successfully");
  } else {
    console.warn("⚠️ Socket.IO already initialized. Returning existing instance.");
  }

  return ioInstance;
}

function getSocketIo() {
  if (!ioInstance) {
    throw new Error("❌ Socket.IO not initialized. Please call socketInstance() first.");
  }
  return ioInstance;
}

module.exports = {
  socketInstance,
  getSocketIo
};