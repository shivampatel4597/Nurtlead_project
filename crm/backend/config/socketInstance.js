const { Server } = require("socket.io");

let ioInstance;


const socketInstance = (httpServer)=>{
  console.log("testing",process.env.VITE_FRONTEND_URL)
if(!ioInstance){
    ioInstance = new Server(httpServer, {
    cors: {
      origin: process.env.VITE_FRONTEND_URL, // your frontend origin
      credentials: true
    }
  });

   console.log("✅ Socket.IO server initialized.");
}else{
     console.warn("⚠️ Socket.IO already initialized. Returning existing instance.");
}

return ioInstance




}


const getSocketIo = ()=>{
  if (!ioInstance) {
    throw new Error("❌ Socket.IO not initialized. Please call initializeSocketIO() first.");
  }
  return ioInstance;
}

module.exports = {socketInstance, getSocketIo}