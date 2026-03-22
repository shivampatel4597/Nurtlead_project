const CustomerRepository = require('../repositories/customersRepository')
const UserAuthRepository = require('../repositories/userAuthRepository')
const CompanyRepository = require('../repositories/companyRepository')
const { Parser } = require('json2csv')
const { format, startOfDay, endOfDay } = require('date-fns')
const fs = require('fs')
const csv = require('csv-parser')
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
    },

     async Export_csv({ status, priority, startDate, endDate, workflowId }) {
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

    // ✅ Fetch leads safely
    if (workflowId === "all_customers") {
      customers = await CustomerRepository.ExportAll_Workflow_CsvCustomers({ where });
    } else {
      customers = await CustomerRepository.ExportWorkflow_Specific_CsvCustomers({
        where,
        workflowId,
      });
    }

    // ✅ No leads found
    if (!customers || customers.length === 0) {
      throw new Error("No customers found for export");
    }

    console.log(customers)
    // ✅ Collect all unique payload keys
    const payloadKeys = [
      ...new Set(
        customers.flatMap((customers) =>
          customers.payload ? Object.keys(customers.payload) : []
        )
      ),
    ];

    const dynamicFields = payloadKeys.map((key) => ({
      label: key.toUpperCase(),
      value: key,
    }));

    const staticFields = [
      { label: "Requirements", value: "requirements" },
      { label: "Status", value: "status" },
      { label: "Priority", value: "priority" },
      { label: "Note", value: "note" },
    ];

    const fields = [...dynamicFields, ...staticFields];

    // ✅ Normalize data for CSV
    const formattedCustomers = customers.map(
      ({ payload = {}, requirements, status, priority, note }) => ({
        ...payload,
        requirements: requirements?.join(", ") || "",
        status,
        priority,
        note,
      })
    );

    const parser = new Parser({ fields });
    const csv = parser.parse(formattedCustomers);

    console.log("✅ CSV export completed");
    return csv;

  } catch (error) {
    console.error("❌ CSV Export Error:", error);
    throw new Error("Failed to export customers");
  }
}
}

module.exports = CustomerService