const CompanyRepository = require("../repositories/companyRepository");
const UserDetailsRepository = require("../repositories/userDetailsRepository");
const UserAuthRepository = require('../repositories/userAuthRepository');
const AuthenticationService = require('../services/authenticationService')
const { uploadImage } = require("../services/imageService");

async function registerCompany({ companyData, userData, file }) {
  try {
    // 1️⃣ Upload image
    const uploadResponse = await uploadImage(file);

    // 2️⃣ Add uploaded image info to user details
    userData.userDetails = {
      ...userData.userDetails,
      imageKitImage: uploadResponse?.url || null,
      fileId: uploadResponse?.fileId || null,

    };

    // 3️⃣ Create userAuth record
    const createdUser = await AuthenticationService.createUserAuth({
      userName: userData.userName,
      email: userData.email,
      password: userData.password,
      role:userData.role
    });

    if (!createdUser) {
      throw new Error("Failed to create user authentication record.");
    }

    // 4️⃣ Link userDetails with created user
    userData.userDetails.userId = createdUser.id;
    await UserDetailsRepository.create(userData.userDetails);

    // 5️⃣ Create company and assign owner
    const createdCompany = await CompanyRepository.create({
      ...companyData,
      ownedById: createdUser.id
    });

    if (!createdCompany) {
      throw new Error("Failed to create company.");
    }

    // 6️⃣ Update userAuth to include companyId
    await UserAuthRepository.updateUser({
      userId: createdUser.id,
      companyId: createdCompany.id
    });

    return {
      success: true,
      message: "Company registered successfully.",
      company: createdCompany,
      user: createdUser
    };

  } catch (error) {
    console.error("Error in registerCompany:", error.message);

    // You can also throw the error to be handled at the controller level
    throw new Error(error.message || "Failed to register company.");
  }
}

module.exports = { registerCompany };
