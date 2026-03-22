const AuthenticationService = require("../../services/authenticationService");

const AuthenticationController = {
  async loginUser(req, res) {
    try {
      console.log("hitting inside thi login")
      const { email, password } = req.body;

      // Call the service
      const result = await AuthenticationService.loginUser({ email, password });

      const isProduction = process.env.NODE_ENV === 'production';

      // Set cookies
      res.cookie('accessToken', result.accessToken, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? 'None' : 'Lax',
        maxAge: 15 * 60 * 1000 // 15 minutes
      });

      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? 'None' : 'Lax',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      // Send success response
      res.status(200).json({
        message: "Login successful",
        user_info: result.user_info
      });

    } catch (error) {
      console.error("Login error:", error);
      res.status(400).json({ message: error.message });
    }
  },

  async logoutUser(req, res) {

    try {
      const userId = Number(req.user.id);
      const cookies = req.cookies;

      // If no refresh token cookie, nothing to do
      if (!cookies?.refreshToken) return res.sendStatus(204);



      // Remove the refresh token from the DB (optional but recommended)
      await AuthenticationService.logoutUser({ userId });


      const isProduction = process.env.NODE_ENV === 'production';
      console.log(isProduction)

      res.clearCookie("accessToken", {
        httpOnly: true,
        sameSite: isProduction ? 'None' : 'Lax',
        secure: isProduction
      });

      res.clearCookie("refreshToken", {
        httpOnly: true,
        sameSite: isProduction ? 'None' : 'Lax',
        secure: isProduction
      });

      return res.status(200).json({ message: "Logged out successfully" });

    } catch (error) {
      console.error("Logout error:", error);
      return res.status(500).json({ message: "Internal Server Error" });
    }
  },



async ForgotPassword(req, res) {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    const result = await AuthenticationService.ForgotPassword({ email });

    if (result?.success) {
      return res.status(200).json({
        message: "Password reset link sent to your mail",
      });
    }

    // fallback (very important)
    return res.status(500).json({
      message: "Unable to send password reset email",
    });

  } catch (error) {
    console.error("Password reset error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}
,

async ResetPassword(req, res) {
  try {
    const { id, token } = req.query;
    const { password } = req.body;

    // ✅ validations
    if (!id || !token) {
      return res.status(400).json({
        message: "Invalid or expired reset link",
      });
    }

    if (!password) {
      return res.status(400).json({
        message: "Password is required",
      });
    }

    // ✅ call reset password service
    const result = await AuthenticationService.ResetPassword({
      userId: Number(id),
      token,
      password,
    });

    if (result?.success) {
      return res.status(200).json({
        message: "Password reset successfully",
      });
    }

    return res.status(400).json({
      message: result?.message || "Invalid or expired token",
    });

  } catch (error) {
    console.error("Reset password error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}
,


  async refreshPageAuthMe(req, res) {
    console.log("hitting this")
    try {
      const userId = parseInt(req.user.id, 10)
      const result = await AuthenticationService.refreshPageAuth(userId)
      res.status(200).json({
        message: "Refresh successful",
        user_info: result.user_info
      });
    } catch (error) {
      console.error("Refresh error:", error);
      res.status(400).json({ message: error.message });
    }

  },

  async getNewAccessToken(req, res) {
    const refreshToken = req.cookies.refreshToken
    try {
      const result = await AuthenticationService.createAccessToken(refreshToken)

      // 4. Set new access token in HttpOnly cookie
      res.cookie('accessToken', result.newAccessToken, {
        httpOnly: true,
        secure: true,             // set to true in production (HTTPS)
        sameSite: 'Strict',
        maxAge: 15 * 60 * 1000    // 15 minutes
      });

      res.status(200).json({
        message: "new access token granted",
        accessToken: result.newAccessToken
      });
    } catch (error) {
      console.error("Refresh error:", error);
      res.status(400).json({ message: error.message });
    }

  }
};

module.exports = AuthenticationController;
