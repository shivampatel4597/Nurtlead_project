const User = require("../../models/user_Auth_Model")

const pageRefresh_Auth_Me = async (req, res) => {
  try {
    console.log("reached here")
   
    const userId = req.user.id; // from JWT set in authMiddleware
 
    const userDetails = await User.findById(userId)
      .select("-password -refreshToken")
      .populate("company", "name");

    if (!userDetails) return res.status(404).json({ message: "User not found", });

    res.status(200).json({ user_info:{ id: userDetails._id, role: userDetails.role}  });
  } catch (error) {
    console.error("❌ Error in /auth/me:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


module.exports = pageRefresh_Auth_Me
