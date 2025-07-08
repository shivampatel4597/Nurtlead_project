const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User_Auth = require("../../models/user_Auth_Model");


const register = async (req, res) => {
  try {
    console.log("Reached register route");

    const {
       name, email,
   phone
    } = req.body;   
    res.status(201).json({ message: `User registered with username ${userName}` });

  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check if user exists
    const userDetails = await User_Auth.findOne({ email });
    if (!userDetails) {
      return res.status(401).json({ message: "Email not found" });
    }

    // 2️⃣ Compare hashed password
    const isMatch = await bcrypt.compare(password, userDetails.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    // 3️⃣ Generate tokens
    const access_token = jwt.sign(
      { id: userDetails._id, role: userDetails.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" } // Access token should be short-lived
    );

    const refresh_token = jwt.sign(
      { id: userDetails._id, role: userDetails.role },
      process.env.JWT_REFRESH_TOKEN,
      { expiresIn: "7d" }
    );

    // 4️⃣ Store refresh token in DB
    userDetails.refreshToken = refresh_token;
    await userDetails.save(); // await is important!

    // 5️⃣ Set cookies
    res.cookie('accessToken', access_token, {
      httpOnly: true,
      maxAge: 15 * 60 * 1000, // 15 minutes
      sameSite: "Lax",
      secure: false // set to true in production with HTTPS
    });

    res.cookie('refreshToken', refresh_token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      sameSite: "Lax",
      secure: false
    });
   console.log("login is success")
    // 6️⃣ Success response
    res.status(200).json({ message: "Login successful",user_info:{ id: userDetails._id, role: userDetails.role} });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { login , register};
