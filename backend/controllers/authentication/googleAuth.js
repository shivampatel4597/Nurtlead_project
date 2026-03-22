const jwt = require('jsonwebtoken')
const UserAuthRepository = require('../../repositories/userAuthRepository')

const googleCallbackHandler = async (req, res) => {

  try {
    const user = req.user

    if (!user) {
      // User not found in DB (passport returned false)
      return res.redirect(`${process.env.VITE_FRONTEND_URL}/notauthorized`);
    }
    const access_token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "15m" })
    const refresh_token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_REFRESH_TOKEN, { expiresIn: "7d" })


    // 4️ Store refresh token in DB
    const loggedUser = await UserAuthRepository.updateRefreshToken({ email: user.email, refreshToken: refresh_token })



    const isProduction = process.env.NODE_ENV === 'production';

    res.cookie('accessToken', access_token, {
      httpOnly: true,
      secure: isProduction,               // 🔐 Send only over HTTPS
      sameSite: isProduction ? 'None' : 'Lax', // 🌐 Allow cross-site in production
      maxAge: 15 * 60 * 1000              // ⏱️ 15 minutes
    });

    res.cookie('refreshToken', refresh_token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'None' : 'Lax',
      maxAge: 7 * 24 * 60 * 60 * 1000     // ⏱️ 7 days
    });

    // res.status(200).json({
    //     message: "Login successful",
    //     user_info: loggedUser.user_info
    //   });

    res.redirect(`${process.env.VITE_FRONTEND_URL}/dashboard`);
  } catch (error) {
    console.error("OAuth callback error:", error);
    res.redirect(`${process.env.VITE_FRONTEND_URL}/notauthorized`);
  }
}

module.exports = googleCallbackHandler