const User = require("../../models/user_Auth_Model");

const logout = async (req, res) => {
  try {
    const cookies = req.cookies;

    // If no refresh token cookie, nothing to do
    if (!cookies?.refreshToken) return res.sendStatus(204);

    const refreshToken = cookies.refreshToken;

    // Remove the refresh token from the DB (optional but recommended)
    const user = await User.findOne({ refreshToken });
    if (user) {
      user.refreshToken = "";
      await user.save();
    }

    // Clear accessToken cookie
    res.clearCookie("accessToken", {
      httpOnly: true,
      sameSite: "Lax", // for local dev
      secure: false    // for localhost (no HTTPS)
    });

    // Clear refreshToken cookie
    res.clearCookie("refreshToken", {
      httpOnly: true,
      sameSite: "Lax",
      secure: false
    });

    return res.status(200).json({ message: "Logged out successfully" });

  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = logout;
