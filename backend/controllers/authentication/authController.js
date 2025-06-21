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
      userName, password, role, name, email,
      gender, company, phone, plan, status,
      department, position, address
    } = req.body;

    // Check if email already exists
    const existingUser = await User_Auth.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

        

    // Create user_auth record
    const newUser_auth = new User_Auth({
      userName,
      email,
      password: hashedPassword,
    
      role,
      
    });



  let companyDoc = await findOrCreateCompany({ company, plan, status, createdBy:newUser_auth._id });

 
newUser_auth.company = companyDoc._id
   
const savedUser =await newUser_auth.save()
console.log("saved user", savedUser)
    // Create user details
    const newUserDetails = new User({
      userId: savedUser._id,
      name,
      email,
      gender,
      phone,
      status,
      department,
      position,
      address
    });

    await newUserDetails.save();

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
