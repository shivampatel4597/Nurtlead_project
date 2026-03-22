
const UserDetailsRepository = require("../repositories/userDetailsRepository");
const UserAuthRepository = require('../repositories/userAuthRepository');
const CompanyRepository = require('../repositories/companyRepository')
const ValidatePhoneNumber = require("../utils/Validatephoneno")
const bcrypt = require('bcrypt')
const ImageKit = require("imagekit");
const prisma = require("../config/prisma");

const UserService = {
    async RegisterEmployee({ userData, adminId }) {
        try {


            // 2. Verify Admin exists
            const adminUser = await UserAuthRepository.findById(adminId);
            if (!adminUser) {
                throw new Error("Admin user not found. Cannot register employee.");
            }

            const { isValid, formattedNumber } = ValidatePhoneNumber(userData.userDetails.phone, userData.userDetails.isoCountry);

            if (!isValid) {
                const err = new Error("Phone number is not valid");
                err.statusCode = 400;
                throw err;
            }



            const hashedPassword = await bcrypt.hash(userData.password, 10);

            // transaction if anything fail roll back 

            const result = await prisma.$transaction(async (tx) => {
                // 4. Create userAuth record
                const createdUser = await UserAuthRepository.create({

                    email: userData.email,
                    password: hashedPassword,
                    role: userData.role,
                    companyId: adminUser.companyId
                }, tx);

                if (!createdUser) {
                    throw new Error("Failed to create user authentication record.");
                }

                // console.log(isValid, formattedNumber)
                const userDetailsData = {
                    ...userData.userDetails,
                    userId: createdUser.id,
                    phone: formattedNumber

                };


                // 6. Create userDetails record
                const userDetails = await UserDetailsRepository.create(userDetailsData, tx);

                // 7. Optionally return created employee info

                return {
                    userDetails, createdUser
                }

            })

            return {
                success: true,
                message: "Employee registered successfully",
                user: {
                    id: result.createdUser.id,

                    details: result.userDetails

                }
            }

        } catch (error) {
            console.error("Error in RegisterEmployee:", error.message);
            throw new Error(error.message || "Failed to register employee");
        }
    },

    async getUserEmployee(adminId) {
        try {

            console.log(adminId)
            let userId = adminId
            const user = await UserAuthRepository.findById(userId);

            const employees = await CompanyRepository.getCompanyEmployees(user.companyId)
            console.log("employees are", employees)
            return {
                employees

            }
        } catch (error) {
            console.error("Error in fetching Employee:", error.message);
            throw new Error(error.message || "Failed to register employee");
        }
    }
    ,

    async updateUserProfile({ userId, updatedData, file }) {
        console.log(updatedData)
        try {



            const User = await UserAuthRepository.findById(userId);

            const { isValid, formattedNumber } = ValidatePhoneNumber(updatedData.phone, updatedData.isoCountry);

         if (!isValid) {
    const error = new Error("Phone number is not valid");
    error.statusCode = 400;
    throw error;
  }

            // ImageKit config
            const imagekit = new ImageKit({
                publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
                privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
                urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
            });


            // for profile image change
            if (file) {

                // console.log("we found the file..........................")
                //   delete imagekit image
                if (User?.details?.fileId) {
                    console.log("inside this")
                    await imagekit.deleteFile(User?.details?.fileId);
                }

                console.log("now here")
                const uploadResponse = await imagekit.upload({
                    file: file.buffer,
                    fileName: file.originalname,
                })
                // console.log("uploaderesoisbse", uploadResponse)

                //   now image changes add in updated data
                updatedData.imageKitImage = uploadResponse.url
                updatedData.fileId = uploadResponse.fileId

            } else {

                // No new file uploaded -> keep old image
                updatedData.imageKitImage = User?.details?.imageKitImage;
                updatedData.fileId = User?.details?.fileId;

            }
            // update user with new data

            updatedData.phone = formattedNumber

            const updateUser = await UserDetailsRepository.updateDetails({ userId, updatedData })
            return updateUser

        } catch (error) {
            console.error("Error in updating user:", error.message);
            throw new Error(error.message || "Failed to update user");
        }
    },


};

module.exports = UserService;
