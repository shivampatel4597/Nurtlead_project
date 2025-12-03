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
const emails = require('./routes/frontend/emailRoutes')
const company = require('./routes/frontend/company')
const calendar = require('./routes/frontend/calendarRoutes')
const ticket = require('./routes/frontend/ticketRoutes')
const admin = require('./routes/frontend/adminRoutes')
const announcement = require('./routes/frontend/announcementRoutes')

const PORT = process.env.PORT || 3000;

// DEBUG helper to identify which route file is crashing
function loadRoute(prefix, router, name) {
  try {
    console.log(`📌 Loading route file -> ${name}`);
    app.use(prefix, router);
  } catch (err) {
    console.error(`❌ ERROR in route file: ${name}`);
    console.error(err);
    throw err;
  }
}

// ------------------------
// Middleware
// ------------------------
app.use(cors({
  origin: [
    "https://npanel.nurtlead.com",
    "http://localhost",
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

// ------------------------
// API Routes with DEBUG
// ------------------------
loadRoute("/api/auth", authRoutes, "authRoutes");

loadRoute("/api/submission", submissionRoute, "submissionRoute");

loadRoute("/api/email", emails, "emails");

loadRoute("/api/leads", leads, "leads");

loadRoute("/api/adminDashboard", admin, "adminRoutes");

loadRoute("/api/customers", customers, "customerRoutes");

loadRoute("/api/users", user, "userRoutes");

loadRoute("/api/third_party_apps", thirdpartyapps, "thirdpartyapps");

loadRoute("/api/workflows", workflowRoutes, "workflowRoutes");

loadRoute("/api/manual_leads", manualLeadRoutes, "manualLeadRoutes");

loadRoute("/api/task", task, "taskRoutes");

loadRoute("/api/calendar", calendar, "calendarRoutes");

loadRoute("/api/company", company, "companyRoutes");

loadRoute("/api/ticket", ticket, "ticketRoutes");

loadRoute("/api/announcement", announcement, "announcementRoutes");

// ------------------------
// Testing Route
// ------------------------
app.get("/api/testing", (req, res) => {
  console.log("server is working fine...")
  res.send("server is working fine...chill")
});

// ------------------------
// Start Server
// ------------------------
server.listen(PORT, '0.0.0.0', () => {});
