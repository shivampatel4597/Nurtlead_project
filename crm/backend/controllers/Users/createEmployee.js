const User_Auth = require("../../models/user_Auth_Model");
const User_Details = require("../../models/user_Model");
const bcrypt = require("bcrypt");

const Register_Employee = async (req, res) => {
  try {


    const { name, email, phone, address, status, gender, password, role } = req.body

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Get companyId from the logged-in admin
    const userAdmin = await User_Auth.findById(req.user.id);
    if (!userAdmin || !userAdmin.company) {
      return res.status(400).json({ message: "Admin or company not found" });
    }

    // Create employee auth
    const Employee_Auth = await User_Auth.create({
      email,
      password: hashedPassword,
      role: role.toLowerCase(),
      company: userAdmin.company,  
    });

    // Create employee details
    const Employee_Details = await User_Details.create({
      userId: Employee_Auth._id,
 
      role:  role.toLowerCase(),

      name,
      email,
      phone,
      address,
      status,
      gender,
    });

    // Respond with success
    return res.status(201).json({
      message: "User registered successfully",
  
    });

  } catch (error) {
    console.error("Register_User error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = Register_Employee;
