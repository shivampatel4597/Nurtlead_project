const express = require('express');
const cors = require('cors');
const path = require('path');
const cookieParser = require('cookie-parser')
require('dotenv').config();


const connectDb = require('./config/db');
const wordpressSubmission = require('./routes/wordpress/wordpressRoute');
const leads = require('./routes/frontend/lead');
const authRoutes = require('./routes/frontend/authRoutes');
const authMiddleware = require('./middlewares/autheMiddlware');
const user = require('./routes/frontend/user');
const task = require('./routes/frontend/task');
const customers = require('./routes/frontend/customer');
 const company = require('./routes/frontend/company')
 const calendar = require('./routes/frontend/calendarRoutes')
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: "http://localhost:5173", // ✅ specify the exact origin
  credentials: true                // ✅ allow cookies to be sent
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

// Connect to MongoDB
connectDb();

// API Routes

app.use("/api/auth",authRoutes);

app.use("/api/wordpress_submission",authMiddleware ,wordpressSubmission);

app.use("/api/leads", authMiddleware, leads);

app.use("/api/customers", authMiddleware,customers);

app.use("/api/users", authMiddleware,user);

app.use("/api/task", authMiddleware, task);
app.use("/api/calendar", authMiddleware, calendar)

app.use("/api/company", company)

app.get("/test", (req,res)=>{

  res.send("Server is live and working fine ")
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
