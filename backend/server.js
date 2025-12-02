const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const blockedAt = require('blocked-at');
const cors = require('cors');
const path = require('path');
const cookieParser = require('cookie-parser');
const passport = require('passport');

require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` });
require('./config/passport');

// ✅ Initialize Socket.IO
const { socketInstance, getSocketIo } = require("./config/Sockethandler");
socketInstance(server); // Initialize it here

const axios = require('axios');
const { connectToDatabase } = require('./config/db');

// ... all your route imports ...

const PORT = process.env.PORT || 3000;

blockedAt((time, stack) => {
  console.log(`⚠ Event loop blocked for ${time}ms`);
  console.log('Stack trace of blocking code:\n', stack.join('\n'));
}, { threshold: 200 });

// Middleware
app.use(cors({
  origin: process.env.VITE_FRONTEND_URL,
  credentials: true
}));

app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,PATCH,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json({ type: ['application/json', 'text/plain'] }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(passport.initialize());

// Connect to database
connectToDatabase();

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/auth", googleRoute);
app.use("/api/submission", submissionRoute);
app.use("/api/email", emails);
app.use("/api/leads", authMiddleware, leads);
app.use("/api/adminDashboard", authMiddleware, admin);
app.use("/api/customers", authMiddleware, customers);
app.use("/api/users", authMiddleware, user);
app.use("/api/third_party_apps", thirdpartyapps);
app.use("/api/workflows", workflowRoutes);
app.use("/api/manual_leads", authMiddleware, manualLeadRoutes);
app.use("/api/task", authMiddleware, task);
app.use("/api/calendar", authMiddleware, calendar);
app.use("/api/company", company);
app.use("/api/announcement", authMiddleware, announcement); // ✅ Uncommented
app.use("/api/ticket", authMiddleware, ticket);

// ✅ Test endpoints
app.get("/api/testing", (req, res) => {
  console.log("server is working fine...");
  res.send("server is working fine...chill");
});

app.get("/api/socket-status", (req, res) => {
  try {
    const io = getSocketIo();
    res.json({
      status: "Socket.IO is running",
      connected_clients: io.engine.clientsCount,
      transports: ["websocket", "polling"]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 Frontend URL: ${process.env.VITE_FRONTEND_URL}`);
  console.log(`🔌 Socket.IO ready`);
});