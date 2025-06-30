const User_Auth = require("../../models/user_Auth_Model");
const User_Details = require("../../models/user_Model");
const bcrypt = require("bcrypt");

const Register_Employee = async (req, res) => {
  try {
 const adminId = req.user.id

    const { name, email, phone, address, status, gender, password } = req.body;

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
      role: "employee",
      company: userAdmin.company,
    });

    // Create employee details
    const Employee_Details = await User_Details.create({
      userId: Employee_Auth._id,
      createdBy:adminId,
      role: "employee",
      name,
      email,
      phone,
      address,
      status,
      gender,
    });

    // Respond with success
    return res.status(201).json({
      message: "Employee registered successfully",
  
    });

  } catch (error) {
    console.error("Register_Employee error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = Register_Employee;
