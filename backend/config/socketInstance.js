const { Server } = require("socket.io");

let ioInstance;

const socketInstance = (httpServer) => {
  console.log("🔌 Initializing Socket.IO with origin:", process.env.VITE_FRONTEND_URL);
  
  if (!ioInstance) {
    ioInstance = new Server(httpServer, {
      cors: {
        origin: process.env.VITE_FRONTEND_URL,
        methods: ["GET", "POST"],
        credentials: true
      },
      path: "/socket.io",
      transports: ["websocket", "polling"],
      pingTimeout: 60000,
      pingInterval: 25000,
    });

    // ✅ Set up connection handler
    ioInstance.on("connection", (socket) => {
      console.log("✅ Client connected:", socket.id);
      console.log("🔗 Transport:", socket.conn.transport.name);
      console.log("👥 Total clients:", ioInstance.engine.clientsCount);

      // Handle custom events
      socket.on("message", (data) => {
        console.log("📨 Message from", socket.id, ":", data);
        // Broadcast to all clients or emit back
        socket.emit("message", { echo: data });
      });

      // Handle disconnection
      socket.on("disconnect", (reason) => {
        console.log("❌ Client disconnected:", socket.id, "| Reason:", reason);
        console.log("👥 Remaining clients:", ioInstance.engine.clientsCount);
      });

      // Handle errors
      socket.on("error", (error) => {
        console.error("❌ Socket error:", socket.id, error);
      });
    });

    // Handle server-level errors
    ioInstance.engine.on("connection_error", (err) => {
      console.error("❌ Connection error:", err.req, err.code, err.message, err.context);
    });

    console.log("✅ Socket.IO server initialized successfully");
  } else {
    console.warn("⚠️ Socket.IO already initialized. Returning existing instance.");
  }

  return ioInstance;
};

const getSocketIo = () => {
  if (!ioInstance) {
    throw new Error("❌ Socket.IO not initialized. Please call socketInstance() first.");
  }
  return ioInstance;
};

module.exports = { socketInstance, getSocketIo };