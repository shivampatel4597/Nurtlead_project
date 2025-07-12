const User_Auth = require("../../models/user_Auth_Model")
const user_details = require("../../models/user_Model")
const pageRefresh_Auth_Me = async (req, res) => {
  try {
    console.log("reached here")
   
    const userId = req.user.id; // from JWT set in authMiddleware
 
    // const userAuth = await User_Auth.findById(userId)
    //   .select("-password -refreshToken")
     

    
    // Get corresponding userdetails
    const userDetails = await user_details.findOne({userId}).select("userId name email role userImage")
        if (!userDetails) return res.status(404).json({ message: "User not found", });
    console.log(userDetails)

    res.status(200).json({ user_info:{ id: userDetails.userId, name:userDetails.name, role: userDetails.role, email:userDetails.email,  image:userDetails.userImage}  });
  } catch (error) {
    console.error("❌ Error in /auth/me:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


module.exports = pageRefresh_Auth_Me
