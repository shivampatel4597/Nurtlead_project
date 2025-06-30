const bcrypt = require('bcrypt');
const User_Auth = require("../../models/user_Auth_Model");
const User = require('../../models/user_Model');
const Company = require('../../models/companyModel');
const findOrCreateCompany = require('../../controllers/company/com_creation')
const jwt = require('jsonwebtoken');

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

    const userDetails = await User_Auth.findOne({ email })
    if (!userDetails) {
      return res.status(401).json({ message: "Email not found" });
    }

    const isMatch = await bcrypt.compare(password, userDetails.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    const token = jwt.sign(
      { id: userDetails._id, role: userDetails.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      token,
      user: {
        userId: userDetails._id,
        email: userDetails.email,
        role: userDetails.role
      },
      message: "Login successful"
    });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { register, login };
