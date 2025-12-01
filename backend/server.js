const express = require('express');
const app = express()
const http = require('http')
const server = http.createServer(app);
const blockedAt = require('blocked-at');
const cors = require('cors');
const path = require('path');
const cookieParser = require('cookie-parser')
const passport = require('passport')


require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` });

require('./config/passport')



const axios = require('axios')
const { connectToDatabase } = require('./config/db');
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
const sockethandler = require("./config/Sockethandler")
const PORT = process.env.PORT || 3000;
// console.log("DEBUG: Loaded PORT =", process.env.PORT, process.env.VITE_FRONTEND_URL);
console.log(process.env.DATABASE_URL)
blockedAt((time, stack) => {
  console.log(`⚠ Event loop blocked for ${time}ms`);
  console.log('Stack trace of blocking code:\n', stack.join('\n'));
}, { threshold: 200 }); // threshold in ms

                         
// Middleware
app.use(cors({
  origin: process.env.VITE_FRONTEND_URL, // ✅ specify the exact origin
  credentials: true                // ✅ allow cookies to be sent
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


// app.use(express.json());
app.use(express.json({ type: ['application/json', 'text/plain'] }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

app.use(passport.initialize())


// Connect to mysql database
connectToDatabase();

sockethandler(server)
// API Routes

app.use("/api/auth", authRoutes);
app.use("/api/auth", googleRoute)

app.use("/api/submission", submissionRoute);
app.use("/api/email", emails)
app.use("/api/leads", authMiddleware, leads);

app.use("/api/adminDashboard", authMiddleware, admin);
app.use("/api/customers", authMiddleware, customers);

app.use("/api/users", authMiddleware, user);

app.use("/api/third_party_apps", thirdpartyapps)
app.use("/api/workflows", authMiddleware, workflowRoutes)
app.use("/api/manual_leads", authMiddleware, manualLeadRoutes)
app.use("/api/task", authMiddleware, task);
// app.use("/api/todo", authMiddleware, todo)
app.use("/api/calendar", authMiddleware, calendar)

app.use("/api/company", company)
// app.use("/api/announcement", authMiddleware, announcement)
app.use("/api/ticket", authMiddleware, ticket)

app.get("/api/testing", (req, res) => {
  console.log("server is working fine...")
  res.send("server is working fine...chill")
})


// // ---------------- SNS WEBHOOK FOR SES EVENTS ---------------- //
// app.post(
//   "/api/email/ses/notifications",
//   express.json({ type: "*/*" }), // important: SNS sends text/plain sometimes
//   async (req, res) => {
//     console.log("hitting this ")
//     try {
//       const messageType = req.headers["x-amz-sns-message-type"];
//       const payload = req.body;
//       console.log("payload is", payload)

//       // console.log("📩 SNS MESSAGE TYPE:", messageType);

    
//   // -------- SUBSCRIPTION CONFIRMATION -------- //
//       if (messageType === "SubscriptionConfirmation") {
//         console.log("📍 SNS SubscriptionConfirmation Received");
//         console.log("➡️ Confirm URL:", payload.SubscribeURL);

//         // auto confirm subscription
//         await axios.get(payload.SubscribeURL);

//         console.log("✅ SNS Subscription Confirmed");
//         return res.sendStatus(200);
//       }
//       // -------- REAL SES NOTIFICATIONS -------- //
//       if (messageType === "Notification") {
//         // console.log("📨 RAW SNS MESSAGE:", payload);

//         let event;
        
//         // Check if this is a nested SNS message (with Message field) or direct SES event
//         if (payload.Message) {
//           // Traditional SNS -> SES flow: Message contains SES event as JSON string
//           event = JSON.parse(payload.Message);
//         } else {
//           // Direct SES event (no Message wrapper)
//           event = payload;
//         }

//         // console.log("📌 SES EVENT RECEIVED:", event);

//         const { eventType, mail, bounce, complaint, delivery } = event;

//         const to = mail?.destination?.[0];

//         switch (eventType) {
//           case "Delivery":
//             console.log(`📬 Delivered to: ${to} at ${delivery.timestamp}`);
//             break;

//           case "Bounce":
//             console.log(`❌ Bounced email: ${to}`);
//             console.log("Bounce Reason:", bounce.bounceType);
//             break;

//           case "Complaint":
//             console.log(`⚠️ Complaint from: ${to}`);
//             break;

//           case "Open":
//             console.log(`👁 Opened by: ${to}`);
//             break;

//           case "Click":
//             console.log(`🖱 Clicked by: ${to}`);
//             console.log("Clicked link:", event.click?.link);
//             break;

//           default:
//             console.log("ℹ️ Other SES event:", eventType);
//         }

//         return res.sendStatus(200);
//       }

//       res.sendStatus(200);
//     } catch (err) {
//       console.error("❌ SNS ERROR:", err);
//       console.error("📨 RAW PAYLOAD THAT FAILED:", req.body);
//       return res.sendStatus(500);
//     }
//   }
// );


server.listen(PORT, '0.0.0.0', () => {

});
