const User_Auth = require("../../models/user_Auth_Model")
const user_details = require("../../models/user_Model")
const pageRefresh_Auth_Me = async (req, res) => {
  try {
    // console.log("reached here")
   
    const userId = req.user.id; // from JWT set in authMiddleware
 
//  console.log("userid is ", userId)

    
    // Get corresponding userdetails
    const userDetails = await user_details.findOne({userId}).select("userId name email role userImage imageKitImage address city state country phone")
        if (!userDetails) return res.status(404).json({ message: "User not found", });
    // console.log(userDetails)

    res.status(200).json({ user_info:{ id: userDetails.userId, name:userDetails.name, role: userDetails.role, email:userDetails.email,  image:userDetails.userImage, imageKit:userDetails.imageKitImage,
      address:userDetails.address, city:userDetails.city, state:userDetails.state, country:userDetails.country, phone:userDetails.phone
    }  });
  } catch (error) {
    console.error("❌ Error in /auth/me:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};


module.exports = pageRefresh_Auth_Me
