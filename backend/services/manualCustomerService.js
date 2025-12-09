
const UserAuthRepository = require('../repositories/userAuthRepository')
const CompanyRepository = require('../repositories/companyRepository')
const ManualCustomerRepository = require('../repositories/ManualCustomersRepository')

const ManualCustomer_Service = {
    // async updateCustomer({ customerId, updatedData }) {

    //     try {


    //         const customer = await CustomerRepository.findCustomerById({ customerId })

    //         if (!customer) throw new Error("customer not found");

    //         const updatedCustomer = await CustomerRepository.updateCustomer({ customerId, updatedData })

    //         if (!updatedCustomer) throw new Error("failed to update customer")



    //         return {
    //             success: true,
    //             message: "Customer updated succesfully",
    //             customer: updatedCustomer
    //         }
    //     } catch (error) {
    //         throw new Error(error.message || "Failed to update customer");
    //     }

    // },
   


    // async getCompanyCustomers({ adminUserId }) {

    //     try {
    //         const adminUser = await UserAuthRepository.findById(adminUserId);

    //         const companyCustomers = await CompanyRepository.companyCustomers({ companyId: adminUser.companyId })
    //         return {
    //             success: true,
    //             message: "All company customers fetched",
    //             companyCustomers
    //         }
    //     } catch (error) {
    //         throw new Error(error.message || "Failed to fetch company customers");
    //     }
    // },

      async GetAllManual_Customers({ companyId }) {

        try {

            const {manualCustomers} = await CompanyRepository.company_ManualCustomers({ companyId})
            return {
                success: true,
                message: "All Manual category customers fetched",
                manualCustomers
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch company manual category customers");
        }
    },

    async getManualCustomers({ manualLeadCategoryId, companyId }) {

        if (!manualLeadCategoryId && !companyId) {
            throw new Error("manual category or company details are missing")
        }
        try {
            const Manual_Customers = await ManualCustomerRepository.Get_ManualCategory_Customers({manualLeadCategoryId, companyId })
            return {
                success: true,
                message: "All manual customers company fetched",
                Manual_Customers
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch company manual customers");
        }
    }
}

module.exports = ManualCustomer_Service