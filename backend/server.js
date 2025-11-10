const express = require('express');
const app = express()
const http = require('http')
const server = http.createServer(app);
const blockedAt = require('blocked-at');
const cors = require('cors');
const path = require('path');
const cookieParser = require('cookie-parser')
const passport = require('passport')
// const mongoose = require('mongoose')
require('dotenv').config()
require('dotenv').config({path: `.env.${process.env.NODE_ENV}`});
require('./config/passport')



const {connectToDatabase} = require('./config/db');
const submissionRoute = require('./routes/frontend/submissionRoute');
const leads = require('./routes/frontend/lead');
const thirdpartyapps = require('./routes/frontend/thirdpartyappRoutes')
const workflowRoutes = require('./routes/frontend/workflowRoute')
const manualLeadRoutes = require('./routes/frontend/manualLeadRoutes')
const authRoutes = require('./routes/frontend/authRoutes');

const googleRoute =require('./routes/frontend/googelAuthRoute')
const authMiddleware = require('./middlewares/autheMiddlware');
const user = require('./routes/frontend/user');
const task = require('./routes/frontend/task');
const todo = require('./routes/frontend/todoRoute')
const customers = require('./routes/frontend/customer');
// const emails = require('./routes/frontend/emailRoutes')
 const company = require('./routes/frontend/company')
 const calendar = require('./routes/frontend/calendarRoutes')
 const ticket = require('./routes/frontend/ticketRoutes') 
const admin = require('./routes/frontend/adminRoutes')
 const announcement = require('./routes/frontend/announcementRoutes')
 const sockethandler = require("./config/Sockethandler")
const PORT = process.env.PORT || 3000;
console.log("DEBUG: Loaded PORT =", process.env.PORT);

blockedAt((time, stack) => {
  console.log(`⚠ Event loop blocked for ${time}ms`);
  console.log('Stack trace of blocking code:\n', stack.join('\n'));
}, { threshold: 200 }); // threshold in ms

// Middleware
app.use(cors({
  origin: process.env.VITE_FRONTEND_URL, // ✅ specify the exact origin
  credentials: true                // ✅ allow cookies to be sent
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

app.use(passport.initialize())


// Connect to mysql database
connectToDatabase();

// mongoose.connection.once("connected", () => {
//   console.log("✅ MongoDB connected. Starting cron jobs...");
//   require('./jobs/calendarReminder');
//   require('./jobs/TicketStatusUpdate');
// });
sockethandler(server)
// API Routes

app.use("/api/auth",authRoutes);  
app.use("/api/auth", googleRoute)

app.use("/api/submission" ,submissionRoute);
// app.use("/api/email",authMiddleware,  emails)
app.use("/api/leads", authMiddleware, leads);

app.use("/api/adminDashboard", authMiddleware ,admin);
app.use("/api/customers", authMiddleware,customers);

app.use("/api/users", authMiddleware,user);

app.use("/api/third_party_apps", thirdpartyapps)
app.use("/api/workflows",authMiddleware, workflowRoutes)
app.use("/api/manual_leads", authMiddleware, manualLeadRoutes)
app.use("/api/task", authMiddleware, task);
// app.use("/api/todo", authMiddleware, todo)
app.use("/api/calendar", authMiddleware, calendar)

app.use("/api/company", company)
// app.use("/api/announcement", authMiddleware, announcement)
app.use("/api/ticket",authMiddleware, ticket)

app.get("/api/testing", (req, res)=>{
  console.log("server is working fine...")
  res.send("server is working fine...chill")
})
// Serve frontend build files
// app.use(express.static(path.resolve(__dirname, "../frontend/dist")));

// All other GET requests except those to `/api/*` should return index.html (for React/Vite routing)
// app.get(/^\/(?!api).*/, (req, res) => {
//   res.sendFile(path.resolve(__dirname, "../frontend/dist/index.html"));
// });



server.listen(PORT, '0.0.0.0', () => {
});
