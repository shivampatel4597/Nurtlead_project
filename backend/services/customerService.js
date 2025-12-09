const CustomerRepository = require('../repositories/customersRepository')
const UserAuthRepository = require('../repositories/userAuthRepository')
const CompanyRepository = require('../repositories/companyRepository')

const CustomerService = {
    async updateCustomer({ customerId, updatedData }) {

        try {


            const customer = await CustomerRepository.findCustomerById({ customerId })

            if (!customer) throw new Error("customer not found");

            const updatedCustomer = await CustomerRepository.updateCustomer({ customerId, updatedData })

            if (!updatedCustomer) throw new Error("failed to update customer")



            return {
                success: true,
                message: "Customer updated succesfully",
                customer: updatedCustomer
            }
        } catch (error) {
            throw new Error(error.message || "Failed to update customer");
        }

    },
   


    async getCompanyCustomers({ adminUserId }) {

        try {
            const adminUser = await UserAuthRepository.findById(adminUserId);

            const companyCustomers = await CompanyRepository.companyCustomers({ companyId: adminUser.companyId })
            return {
                success: true,
                message: "All company customers fetched",
                companyCustomers
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch company customers");
        }
    },

      async GetAllWorkflow_Customers({ companyId }) {

        try {

            const {customers} = await CompanyRepository.companyCustomers({ companyId})
            return {
                success: true,
                message: "All workflow customers fetched",
                customers
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch company customers");
        }
    },

    async getWorkflowCustomers({ workflowId, companyId }) {

        if (!workflowId && !companyId) {
            throw new Error("workflow or company details are missing")
        }
        try {
            const companyCustomers = await CustomerRepository.getWorkflowCustomers({ workflowId, companyId })
            return {
                success: true,
                message: "All company customers fetched",
                companyCustomers
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch company customers");
        }
    }
}

module.exports = CustomerService