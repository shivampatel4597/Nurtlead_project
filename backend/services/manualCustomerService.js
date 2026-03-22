
const UserAuthRepository = require('../repositories/userAuthRepository')
const CompanyRepository = require('../repositories/companyRepository')
const ManualCustomerRepository = require('../repositories/ManualCustomersRepository')

const { Parser } = require('json2csv')
const { format, startOfDay, endOfDay } = require('date-fns')
const fs = require('fs')
const csv = require('csv-parser')

const ManualCustomer_Service = {
    async Update_Manual_Customer({ customerId, updatedData }) {

        try {


            const customer = await ManualCustomerRepository.findManualCustomerById({ manualCustomerId:customerId })

            if (!customer) throw new Error("customer not found");

            const updatedCustomer = await ManualCustomerRepository.Update_ManualCustomer({ manualCustomerId:customer.id, updatedData })

            if (!updatedCustomer) throw new Error("failed to update manual customer")



            return {
                success: true,
                message: "Manual Customer updated succesfully",
                manual_customer: updatedCustomer
            }
        } catch (error) {
            throw new Error(error.message || "Failed to update manual customer");
        }

    },
   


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

      async GetAllManual_Customers({ UserId }) {

        try {
  const User = await UserAuthRepository.findById(UserId);
            const {manualCustomers} = await CompanyRepository.company_ManualCustomers({ companyId: User.companyId})
            return {
                success: true,
                message: "All Manual category customers fetched",
                manualCustomers
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch company manual category customers");
        }
    },

    async GetManualCategory_Customers({ manualLeadCategoryId, companyId }) {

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
    },

      async Export_csv({
        status,
        priority,
        startDate,
        endDate,
        manualLeadCategoryId,
    }) {
        try {
            let customers = [];

            const where = {};

            if (status) where.status = status;
            if (priority) where.priority = priority;

            if (startDate && endDate) {
                where.createdAt = {
                    gte: startOfDay(new Date(startDate)),
                    lte: endOfDay(new Date(endDate)),
                };
            }

            if (manualLeadCategoryId == "all_customers") {
                // ✅ Fetch all leads safely
                customers =
                    await ManualCustomerRepository.ExportAll_Manual_CsvCustomers({
                        where,
                    });
            } else {
                // ✅ Fetch manual leads safely
                customers =
                    await ManualCustomerRepository.ExportManualCategory_Specific_CsvCustomers({
                        where,
                        manualLeadCategoryId,
                    });
            }



            // ✅ No leads found
            if (!customers || customers.length === 0) {
                throw new Error(
                    `No customers found for manual category ${manualLeadCategoryId}`
                );
            }

            // ✅ Collect all unique payload keys (SAME AS WORKFLOW)
            const payloadKeys = [
                ...new Set(
                    customers.flatMap((customer) =>
                        customer.payload ? Object.keys(customer.payload) : []
                    )
                ),
            ];

            const dynamicFields = payloadKeys.map((key) => ({
                label: key.toUpperCase(),
                value: key,
            }));

            const staticFields = [
                { label: "Requirement", value: "requirement" },
                { label: "Status", value: "status" },
                { label: "Priority", value: "priority" },
                { label: "Note", value: "note" },
            ];

            const fields = [...dynamicFields, ...staticFields];

            // ✅ Normalize data for CSV (IMPORTANT)
            const formattedCustomers = customers.map(
                ({ payload = {}, requirement, status, priority, note }) => ({
                    ...payload,
                    requirement: requirement?.join(", ") || "",
                    status,
                    priority,
                    note,
                })
            );

            const parser = new Parser({ fields });
            const csv = parser.parse(formattedCustomers );

            console.log("✅ Manual customers CSV export completed");
            return csv;

        } catch (error) {
            console.error("❌ Manual CSV Export Error:", error);
            throw new Error("Failed to export manual customers");
        }
    }
}

module.exports = ManualCustomer_Service