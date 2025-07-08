
const jwt = require('jsonwebtoken')

 const refreshAccessToken = async (req, res) => {
const refreshToken = req.cookies.refresh_token;
  // 1. Check if refresh token exists
  if (!refreshToken) {
    return res.status(401).json({ message: 'No refresh token provided' });
  }

  try {
    // 2. Verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

    const userId = decoded.userId;

    // 3. Create new access token
    const newAccessToken = jwt.sign(
      { userId },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: '15m' } // short-lived
    );

    // 4. Set new access token in HttpOnly cookie
    res.cookie('access_token', newAccessToken, {
      httpOnly: true,
      secure: true,             // set to true in production (HTTPS)
      sameSite: 'Strict',
      maxAge: 15 * 60 * 1000    // 15 minutes
    });

    res.status(200).json({ message: 'Access token refreshed' });

  } catch (err) {
    return res.status(403).json({ message: 'Invalid or expired refresh token' });
  }
};

module.exports = refreshAccessToken