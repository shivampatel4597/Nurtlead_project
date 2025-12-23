const UserAuthRepository = require('../repositories/userAuthRepository');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const ImageKit = require("imagekit");

const AuthenticationService = {
  // Create a new user
  async createUserAuth({ userName, email, password, role }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    return UserAuthRepository.create({
      userName,
      email,
      password: hashedPassword,
      role
    });
  },


  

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
        fileId:user.details.fileId,
        address: user.details.address,
        city: user.details.city,
        state: user.details.state,
        country: user.details.country
      }
    };
  },

  async logoutUser({userId}){
    try{
 const User = await UserAuthRepository.findById(userId);
 
       if (!User) throw new Error("User not found");

       const userLogout = await UserAuthRepository.logoutUser({userId, refreshToken:null})
    
       return userLogout
    }catch(error){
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
          fileId:user.details.fileId,
          address: user.details.address,
          city: user.details.city,
          state: user.details.state,
          country: user.details.country,
          company: user.company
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
