
const UserDetailsRepository = require("../repositories/userDetailsRepository");
const UserAuthRepository = require('../repositories/userAuthRepository');
const CompanyRepository = require('../repositories/companyRepository')
const bcrypt = require('bcrypt')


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
     const userDetails =       await UserDetailsRepository.create(userDetailsData);

            // 7. Optionally return created employee info
            return {
                success: true,
                message: "Employee registered successfully",
                user: {
                    id: createdUser.id,

                     details:userDetails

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
};

module.exports = UserService;
