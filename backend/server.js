const express = require('express');
const app = express()
const http = require('http')
const server = http.createServer(app);
const blockedAt = require('blocked-at');
const cors = require('cors');
const path = require('path');
const cookieParser = require('cookie-parser')
const passport = require('passport')
const sockethandler = require("./config/Sockethandler")

require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` });

require('./config/passport')

sockethandler(server)

const axios = require('axios')
const { connectToDatabase } = require('./config/db');

// Route imports
const submissionRoute = require('./routes/frontend/submissionRoute');
const leads = require('./routes/frontend/lead');
const thirdpartyapps = require('./routes/frontend/thirdpartyappRoutes')
const workflowRoutes = require('./routes/frontend/workflowRoute')
const manualLeadRoutes = require('./routes/frontend/manualLeadRoutes')
const authRoutes = require('./routes/frontend/authRoutes');
const googleRoute = require('./routes/frontend/googelAuthRoute')
const authMiddleware = require('./middlewares/autheMiddlware');
const user = require('./routes/frontend/user');
const task = require('./routes/frontend/task');
const todo = require('./routes/frontend/todoRoute')
const customers = require('./routes/frontend/customer');
const manualCustomerRoutes = require('./routes/frontend/manualCustomerRoutes')
const emails = require('./routes/frontend/emailRoutes')
const company = require('./routes/frontend/company')
const calendar = require('./routes/frontend/calendarRoutes')
const ticket = require('./routes/frontend/ticketRoutes')
const dashboard = require('./routes/frontend/dashboardRoutes')
const superadmin = require('./routes/frontend/superadminRoutes')
const announcement = require('./routes/frontend/announcementRoutes')

const PORT = process.env.PORT || 3000;

// ------------------------
// Middleware
// ------------------------
app.use(cors({
  origin: [
    "https://npanel.nurtlead.com",
    "https://www.npanel.nurtlead.com",
    "http://localhost:5173",
    "http://127.0.0.1"
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}))

app.options("/*", cors());

app.use(express.json({ type: ['application/json', 'text/plain'] }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.use(passport.initialize())

// ------------------------
// Database Connection
// ------------------------
connectToDatabase();

// run cron jobs

require("./jobs/EmailCampaginScheduler")

// ------------------------
// API Routes
// ------------------------
// Public routes (no auth required)
app.use("/api/auth", authRoutes);
app.use("/api/auth", googleRoute);
app.use("/api/todo", authMiddleware, todo);
app
// Protected routes (auth required)
app.use("/api/submission", authMiddleware, submissionRoute);
app.use("/api/email",  emails);
app.use("/api/leads", authMiddleware, leads);
app.use("/api/adminDashboard", authMiddleware, dashboard);
app.use("/api/superadminDashboard", authMiddleware, superadmin);
app.use("/api/customers", authMiddleware, customers);
app.use("/api/manual_customers", authMiddleware, manualCustomerRoutes);
app.use("/api/users", authMiddleware, user);
app.use("/api/third_party_apps", thirdpartyapps);
app.use("/api/workflows", workflowRoutes);
app.use("/api/manual_leads", authMiddleware, manualLeadRoutes);
app.use("/api/task", authMiddleware, task);
app.use("/api/calendar", authMiddleware, calendar);
app.use("/api/company", authMiddleware, company);
app.use("/api/ticket", authMiddleware, ticket);
app.use("/api/announcement", authMiddleware, announcement);

// ------------------------
// Testing Route
// ------------------------
app.get("/api/testing", (req, res) => {
  console.log("server is working fine...")
  res.send("server is working fine")
});

// ------------------------
// Start Server
// ------------------------
server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on port ${PORT}`);
});