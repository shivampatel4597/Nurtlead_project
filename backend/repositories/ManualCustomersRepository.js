const prisma = require("../config/prisma")


const ManualCustomerRepository = {
    async Create_ManualCustomer({ data }) {


        return prisma.manualCustomers.create({
            data
        })
    },
    async findManualCustomerById({ manualCustomerId }) {
        return prisma.manualCustomers.findUnique({
            where: { id: manualCustomerId }
        })
    },

async Find_ManualCustomer_ByEmail({ email, manualLeadCategoryId }) {
  
  if (!email) return null;
  const normalizedEmail = email.toLowerCase();

  try {
    const result = await prisma.$queryRaw`
      SELECT JSON_UNQUOTE(JSON_EXTRACT(payload, '$.email')) AS email
      FROM ManualCustomers
      WHERE manualLeadCategoryId = ${Number(manualLeadCategoryId)}
        AND JSON_UNQUOTE(JSON_EXTRACT(payload, '$.email')) = ${normalizedEmail}
      LIMIT 1
    `;

    return result[0] || null;
  } catch (err) {
    console.error("Prisma query error in findManualCustomerByEmail:", err);
    throw err; // or return null depending on your error handling
  }
}
,
    async Update_ManualCustomer({ manualCustomerId, updatedData }) {
        return prisma.manualCustomers.update({
            where: { id: manualCustomerId},
            data: updatedData
        })
    },
    async GetAll_ManualCustomers_Count(dayStart, dayEnd, companyId) {
        return prisma.manualCustomers.count({ where: { createdAt: { gte: dayStart, lte: dayEnd } , companyId} })
    },



     async Get_ManualCategory_Customers({manualLeadCategoryId, companyId}){
return prisma.manualCustomers.findMany({
  where:{manualLeadCategoryId, companyId}
})
    },

    async ExportManualCategory_Specific_CsvCustomers({ where, manualLeadCategoryId }) {
        return prisma.manualCustomers.findMany({
            where: { manualLeadCategoryId: manualLeadCategoryId, ...where },
           
        })

    },

  

         async ExportAll_Manual_CsvCustomers({ where}) {
        return prisma.manualCustomers.findMany({
            where: { ...where },
           
        })

}}

module.exports = ManualCustomerRepository