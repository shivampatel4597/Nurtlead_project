const prisma = require("../config/prisma")


const CustomerRepository = {
  async createCustomer({ data }) {


    return prisma.customers.create({
      data
    })
  },
  async findCustomerById({ customerId }) {
    return prisma.customers.findUnique({
      where: { id: customerId }
    })
  },

  async findCustomerByEmail({ email, workflowId }) {

    if (!email) return null;
    const normalizedEmail = email.toLowerCase();

    try {
      const result = await prisma.$queryRaw`
      SELECT JSON_UNQUOTE(JSON_EXTRACT(payload, '$.email')) AS email
      FROM Customers
      WHERE workflowId = ${Number(workflowId)}
        AND JSON_UNQUOTE(JSON_EXTRACT(payload, '$.email')) = ${normalizedEmail}
      LIMIT 1
    `;

      return result[0] || null;
    } catch (err) {
      console.error("Prisma query error in findCustomerByEmail:", err);
      throw err; // or return null depending on your error handling
    }
  }
  ,
  async updateCustomer({ customerId, updatedData }) {
    return prisma.customers.update({
      where: { id: customerId },
      data: updatedData
    })
  },

  async getAllCustomersCount(dayStart, dayEnd, companyId) {
    return prisma.customers.count({ where: { createdAt: { gte: dayStart, lte: dayEnd }, companyId } })
  },



  async getWorkflowCustomers({ workflowId, companyId }) {
    return prisma.customers.findMany({
      where: { workflowId, companyId }
    })
  },


    async ExportWorkflow_Specific_CsvCustomers({ where, workflowId }) {
        return prisma.customers.findMany({
            where: { workflowId: workflowId, ...where },
           
        })

    },


     async ExportAll_Workflow_CsvCustomers({ where}) {
        return prisma.customers.findMany({
            where: { ...where },
           
        })

    },
}

module.exports = CustomerRepository