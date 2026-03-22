import { io } from "socket.io-client";

// Use environment variable for Socket.IO URL, fallback to current origin
const SOCKET_URL = import.meta.env.VITE_BACKEND_URL;


const socket = io(SOCKET_URL, {
  withCredentials: true,
  transports: ["websocket"],
  secure: true,
});

socket.on("connect", () => {
  // console.log("🔥 SOCKET CONNECTED:", socket.id);
  // console.log("🌐 Connected to:", SOCKET_URL);
  // console.log("🔗 Transport:", socket.io.engine.transport.name);
});

socket.on("connect_error", (err) => {
  console.error("❌ SOCKET CONNECT ERROR:", err.message);
  console.error("🌐 Attempted URL:", SOCKET_URL);
  console.error("📋 Error details:", err);
});

socket.on("disconnect", (reason) => {
  console.warn("⚠️ Socket disconnected:", reason);
  if (reason === "io server disconnect") {
    // Server disconnected, reconnect manually
    socket.connect();
  }
});

socket.on("reconnect", (attemptNumber) => {
  console.log("🔄 Reconnected after", attemptNumber, "attempts");
});

socket.on("reconnect_error", (err) => {
  console.error("❌ Reconnection error:", err.message);
});

export default socket