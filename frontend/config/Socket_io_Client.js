import { io } from "socket.io-client";

 const socket = io("https://npanel.nurtlead.com", {
  withCredentials: true,
  transports: ["websocket", "polling"],
  secure: true,
});

socket.on("connect", () => {
  console.log("🔥 SOCKET CONNECTED:", socket.id);
});

socket.on("connect_error", (err) => {
  console.log("❌ SOCKET CONNECT ERROR:", err.message);
});


export default socket