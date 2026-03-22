const CompanyRepository = require("../repositories/companyRepository");
const UserDetailsRepository = require("../repositories/userDetailsRepository");
const UserAuthRepository = require('../repositories/userAuthRepository');
const AuthenticationService = require('../services/authenticationService')
const { uploadImage } = require("../services/imageService");
const prisma = require("../config/prisma");
const bcrypt = require('bcrypt')

const CompanyService = {
  async registerCompany({ companyData, userData, file }) {

     let uploadResponse = null
    try {

      // 1️⃣ Upload image if file is provided 

      if (file) {
        uploadResponse = await uploadImage(file);
      }

      const hashedPassword = await bcrypt.hash(userData.password, 10);
      // 2️⃣ Add uploaded image info to user details
      userData.userDetails = {
        ...userData.userDetails,
        imageKitImage: uploadResponse?.url || null,
        fileId: uploadResponse?.fileId || null,

      };

      const result = await prisma.$transaction(async (tx) => {
        // 3️⃣ Create userAuth record
        const createdUser = await UserAuthRepository.create({
          userName: userData.userName,
          email: userData.email,
          password: hashedPassword,
          role: userData.role
        }, tx);

        if (!createdUser) {
          throw new Error("Failed to create user authentication record.");
        }

        // 4️⃣ Link userDetails with created user
        userData.userDetails.userId = createdUser.id;


        await UserDetailsRepository.create(userData.userDetails, tx);


        // 5️⃣ Create company and assign owner
        const createdCompany = await CompanyRepository.create({
          ...companyData,
          ownedById: createdUser.id
        }, tx);

        if (!createdCompany) {
          throw new Error("Failed to create company.");
        }

        // 6️⃣ Update userAuth to include companyId
        await UserAuthRepository.updateUser({
          userId: createdUser.id,
          companyId: createdCompany.id
        }, tx);


        return {
          message: "Company registered successfully.",
          company: createdCompany,
          user: createdUser
        };

      })

      return result;

    } catch (error) {
      console.error("Error in registerCompany:", error.message);

      
    // 🔥 Rollback external upload manually
    if (uploadResponse?.fileId) {
      try {
        await deleteImage(uploadResponse.fileId);
      } catch (imgErr) {
        console.error("Failed to delete uploaded image:", imgErr.message);
      }
    }
      // You can also throw the error to be handled at the controller level
      throw new Error(error.message || "Failed to register company.");
    }
  },

  async GetAll_Companies({ userId }) {
    try {
      const user = await UserAuthRepository.findById(userId);

      if (user.role !== "SUPERADMIN") {
        throw new Error("User not allowed to access info");
      }
      const companies = await CompanyRepository.findAllCompanies();
      return companies

    } catch (error) {
      throw new Error(error.message || "Error fetching company details");
    }
  }
}



module.exports = CompanyService
