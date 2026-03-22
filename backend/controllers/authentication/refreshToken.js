
const jwt = require('jsonwebtoken')
const User_Auth = require("../../models/user_Auth_Model")





 const refreshAccessToken = async (req, res) => {

 

  // console.log("hitting refersh token page", req.cookies)
const refreshToken = req.cookies.refreshToken


  // 1. Check if refresh token exists
  if (!refreshToken) {
    return res.status(401).json({ message: 'No refresh token provided' });
  }

  try {
    // 2. Verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN);
    // console.log("decoded is ", decoded)     

    const userId = decoded.id;

    const user_auth = await User_Auth.findById(userId)

    // 3. Create new access token
    const newAccessToken = jwt.sign(
       { id: user_auth._id, role: user_auth.role },
      process.env.JWT_SECRET,
      { expiresIn: '15m' } // short-lived
    );

    // 4. Set new access token in HttpOnly cookie
    res.cookie('accessToken', newAccessToken, {
      httpOnly: true,
      secure: true,             // set to true in production (HTTPS)
      sameSite: 'Strict',
      maxAge: 15 * 60 * 1000    // 15 minutes
    });
// console.log("rese send seuccesfully")
    res.status(200).json({ message: 'Access token refreshed' });

  } catch (err) {
    return res.status(403).json({ message: 'Invalid or expired refresh token' });
  }
};

module.exports = refreshAccessToken