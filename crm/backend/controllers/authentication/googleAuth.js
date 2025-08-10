const jwt = require('jsonwebtoken')
const User_Auth = require("../../models/user_Auth_Model")
const user_details = require("../../models/user_Model")

const googleCallbackHandler = async(req, res)=>{
    try{
        const user = req.user
        const access_token = jwt.sign({id:user._id, role:user.role}, process.env.JWT_SECRET, {expiresIn:"15m"})
        const refresh_token = jwt.sign({id:user._id, role:user.role}, process.env.JWT_REFRESH_TOKEN, {expiresIn:"7d"})

      // 4️ Store refresh token in DB
    user.refreshToken = refresh_token;
    await user.save(); // await is important!

   //  Set cookies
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

      
    res.redirect(`${process.env.VITE_FRONTEND_URL}/dashboard`); 
    }catch(error){
          console.error("OAuth callback error:", error);
    res.redirect(`${process.env.VITE_FRONTEND_URL}/notauthorized`);
    }
}

module.exports = googleCallbackHandler