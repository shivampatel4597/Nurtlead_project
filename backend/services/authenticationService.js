const UserAuthRepository = require('../repositories/userAuthRepository');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const ImageKit = require("imagekit");
const createPasswordResetEmailBody = require('../utils/PasswordResetEmailBody')
const { SESClient, SendEmailCommand } = require('@aws-sdk/client-ses');
const AuthenticationService = {
  // Create a new user
  async createUserAuth({ userName, email, password, role }) {
  auth
    return UserAuthRepository.create({
      userName,
      email,
      password: hashedPassword,
      role
    });
  },

  // forgot password
  async ForgotPassword({ email }) {
    try {

      const user = await UserAuthRepository.findByEmail({ email });
      if (!user) {
        throw new Error("USER_NOT_FOUND");
      }

      const secret =
        process.env.JWT_SECRET_RESET_PASSWORD + user.password;

      const resetToken = jwt.sign(
        { id: user.id },
        secret,
        { expiresIn: "5m" }
      );

      const resetUrl = `${process.env.VITE_FRONTEND_URL}/reset_password?id=${user.id}&token=${resetToken}`;

      const { text, html } = createPasswordResetEmailBody(resetUrl);

      const sesClient = new SESClient({
        region: process.env.AWS_REGION,
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        },
      });

      const params = {
        Destination: { ToAddresses: [email] },
        Message: {
          Subject: { Data: "Reset your password" },
          Body: {
            Html: { Data: html },
            Text: { Data: text || "" },
          },
        },
        Source: "no-reply@nurtlead.com",
      };

      const command = new SendEmailCommand(params);
      await sesClient.send(command);

      return { success: true };

    }
    catch (error) {
      console.error("ForgotPassword error:", error);
      throw error;
    }
  }
  ,
async ResetPassword({ userId, token, password }) {
  try {
    const user = await UserAuthRepository.findById(userId);
    if (!user) {
      throw new Error("USER_NOT_FOUND");
    }

    const secret =
      process.env.JWT_SECRET_RESET_PASSWORD + user.password;

    try {
      jwt.verify(token, secret);
    } catch (error) {
      throw new Error("TOKEN_EXPIRED");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const updated = await UserAuthRepository.updatePassword({email : user.email,
      password: hashedPassword});

    if (!updated) {
      throw new Error("PASSWORD_UPDATE_FAILED");
    }

    return { success: true };
  } catch (error) {
    console.error("ResetPassword service error:", error);
    throw error;
  }
}
,

  // Login user
  async loginUser({ email, password }) {
    // 1️⃣ Check email
    const user = await UserAuthRepository.findByEmail({ email });
    if (!user) throw new Error("Email not found");

    // 2️⃣ Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Incorrect password");

    // 3️⃣ Generate tokens
    const accessToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    const refreshToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_REFRESH_TOKEN,
      { expiresIn: "7d" }
    );

    // 4️⃣ Save refresh token in DB
    await UserAuthRepository.saveRefreshToken({ userId: user.id, refreshToken });

    // 5️⃣ Return tokens and user info to controller
    return {
      accessToken,
      refreshToken,
      user_info: {
        id: user.id,
        role: user.role,
        name: user.name,
        email: user.email,
        imageKitImage: user.details.imageKitImage,
        fileId: user.details.fileId,
        address: user.details.address,
        city: user.details.city,
        state: user.details.state,
        country: user.details.country,
        createdAt: user.createdAt
      }
    };
  },

  async logoutUser({ userId }) {
    try {
      const User = await UserAuthRepository.findById(userId);

      if (!User) throw new Error("User not found");

      const userLogout = await UserAuthRepository.logoutUser({ userId, refreshToken: null })

      return userLogout
    } catch (error) {
      throw new Error("failed to logout user");
    }

  },
  // refresh page auth me
  async refreshPageAuth(userId) {
    try {
      const user = await UserAuthRepository.find_UserDetailsById(userId)


      if (!user) throw new Error("User not found")

      return {
        user_info: {
          id: user.id,

          role: user.role,
          email: user.email,
          name: user.details.name,
          phone: user.details.phone,
          image: user.details.userImage,
          imageKitImage: user.details.imageKitImage,
          fileId: user.details.fileId,
          address: user.details.address,
          city: user.details.city,
          state: user.details.state,
          country: user.details.country,
          company: user.company,
             createdAt: user.createdAt
        }
      }
    } catch (error) {
      console.error("Error in refreshing:", error.message);

      // You can also throw the error to be handled at the controller level
      throw new Error(error.message || "Failed to refresh.");
    }
  },

  //create new Acess token from refresh token
  async createAccessToken(refreshToken) {


    try {
      if (!refreshToken) throw new Error('No refresh token provided')

      // 1. Verify refresh token
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN);


      const userId = decoded.id;

      //  find user 
      const user = await UserAuthRepository.findById(userId)

      // 2. Create new access token
      const newAccessToken = jwt.sign(
        { id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '15m' } // short-lived
      );

      return { newAccessToken }


    } catch (error) {
      console.log(error.message)
      throw new Error(error.message || "Failed to grant new access token.");
    }
  }
};

module.exports = AuthenticationService;
