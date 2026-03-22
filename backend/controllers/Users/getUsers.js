const Users = require('../../models/user_Model');
const User_Auth = require("../../models/user_Auth_Model");

const getUsers = async (req, res) => {
  const loggedInUserId = req.user.id;

  try {
    const currentUser = await User_Auth.findOne({ _id: loggedInUserId });
    // console.log("current user is", currentUser)

    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    let targetRoles = [];

    if (currentUser.role === "admin") {
      targetRoles = ['manager', 'employee'];
    } else if (currentUser.role === "manager") {
      targetRoles = ['employee'];
    } else {
      return res.status(200).json([]); // Employee shouldn't assign anyone
    }

    // Step 1: Get target auth users based on role & company
    const authUsers = await User_Auth.find({
      company: currentUser.company,
      role: { $in: targetRoles }
    });

    const authIds = authUsers.map((u) => u._id);

    // Step 2: Get corresponding users from Users model
    const detailedUsers = await Users.find({
      userId: { $in: authIds }
    });

    // console.log("detailed", detailedUsers)
    res.status(200).json(detailedUsers);

  } catch (err) {
    console.error("Error in getUsers:", err);
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = getUsers;
