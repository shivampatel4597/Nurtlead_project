const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User_Auth = require("../../models/user_Auth_Model");
const User_Details = require("../../models/user_Model")

const register = async (req, res) => {
  try {
    const {
       name, email,
   phone
    } = req.body;   
    res.status(201).json({ message: `User registered with username ${userName}` });

  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Internal server error", error });
  }z
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check if user exists
    const user_auth = await User_Auth.findOne({ email });
    const user_details = await User_Details.findOne({email})






    if (!user_auth) {
      return res.status(401).json({ message: "Email not found" });
    }

    // 2️⃣ Compare hashed password
    const isMatch = await bcrypt.compare(password, user_auth.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    // 3️⃣ Generate tokens
    const access_token = jwt.sign(
      { id: user_auth._id, role: user_auth.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" } // Access token should be short-lived
    );

    const refresh_token = jwt.sign(
      { id: user_auth._id, role: user_auth.role },
      process.env.JWT_REFRESH_TOKEN,
      { expiresIn: "7d" }
    );

    // 4️⃣ Store refresh token in DB
   user_auth.refreshToken = refresh_token;
    await user_auth.save(); // await is important!

const isProduction = process.env.NODE_ENV === 'production';

res.cookie('accessToken', access_token, {
  httpOnly: true,
  secure: isProduction,               // 🔐 Send only over HTTPS
  sameSite: isProduction ? 'None' : 'Lax', // 🌐 Allow cross-site in production
  maxAge: 15 * 60 * 1000              // ⏱️ 15 minutes
});

res.cookie('refreshToken', refresh_token, {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? 'None' : 'Lax',
  maxAge: 7 * 24 * 60 * 60 * 1000     // ⏱️ 7 days
});

    // 6️⃣ Success response
    res.status(200).json({ message: "Login successful",user_info:{ id: user_details.userId, role: user_details.role, email:user_details.email, imageKit:user_details.imageKitImage,

      address:user_details.role, city:user_details.city, state:user_details.state, country:user_details.country
    } });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { login , register};
