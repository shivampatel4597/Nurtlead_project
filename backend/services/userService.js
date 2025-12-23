
const UserDetailsRepository = require("../repositories/userDetailsRepository");
const UserAuthRepository = require('../repositories/userAuthRepository');
const CompanyRepository = require('../repositories/companyRepository')
const bcrypt = require('bcrypt')
const ImageKit = require("imagekit");

const UserService = {
    async RegisterEmployee({ userData, adminId }) {
        try {


            // 2. Verify Admin exists
            const adminUser = await UserAuthRepository.findById(adminId);
            if (!adminUser) {
                throw new Error("Admin user not found. Cannot register employee.");
            }


            const hashedPassword = await bcrypt.hash(userData.password, 10);
            // 4. Create userAuth record
            const createdUser = await UserAuthRepository.create({

                email: userData.email,
                password: hashedPassword,
                role: userData.role,
                companyId: adminUser.companyId
            });



            if (!createdUser) {
                throw new Error("Failed to create user authentication record.");
            }


            const userDetailsData = {
                ...userData.userDetails,
                userId: createdUser.id,   // link with created auth user

            };

            // 6. Create userDetails record
            const userDetails = await UserDetailsRepository.create(userDetailsData);

            // 7. Optionally return created employee info
            return {
                success: true,
                message: "Employee registered successfully",
                user: {
                    id: createdUser.id,

                    details: userDetails

                },
            };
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
        try {

            console.log("updated data",updatedData)

            const User = await UserAuthRepository.findById(userId);

            // ImageKit config
            const imagekit = new ImageKit({
                publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
                privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
                urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
            });


            // for profile image change
            if (file) {

                console.log("we found the file..........................")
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
                console.log("uploaderesoisbse", uploadResponse)

                //   now image changes add in updated data
                updatedData.imageKitImage = uploadResponse.url
                updatedData.fileId = uploadResponse.fileId

            } else {

                // No new file uploaded -> keep old image
                updatedData.imageKitImage = User?.details?.imageKitImage;
                updatedData.fileId = User?.details?.fileId;

            }
            // update user with new data

            console.log(updatedData)

            const updateUser = await UserDetailsRepository.updateDetails({ userId, updatedData })
            return updateUser

        } catch (error) {
            console.error("Error in updating user:", error.message);
            throw new Error(error.message || "Failed to update user");
        }
    }
};

module.exports = UserService;
