const express = require('express');
const cors = require('cors');
const path = require('path');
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
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDb();

// API Routes

app.use("/api/auth", authRoutes);

app.use("/api/wordpress_submission",authMiddleware ,wordpressSubmission);

app.use("/api/leads", authMiddleware, leads);

app.use("/api/customers", authMiddleware,customers);

app.use("/api/users", authMiddleware,user);

app.use("/api/task", authMiddleware, task);

app.use("/api/company", company)

// // Serve frontend build files
// app.use(express.static(path.join(__dirname, '../frontend/dist')));

// // React SPA fallback
// app.get('*', (req, res) => {
//   res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
// });

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
