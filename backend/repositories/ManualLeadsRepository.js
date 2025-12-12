const prisma = require("../config/prisma")
const { Prisma } = require('@prisma/client');
const ManualLeadsRepository = {

   async Total_Manual_Leads(){
        return prisma.manualLeads.count();
    },

    async Create_ManualLead({ data }) {
        return prisma.manualLeads.create({
            data
        })
    },


       async getManualCategory_Leads({ manualLeadCategoryId, companyId}){
return prisma.manualLeads.findMany({
  where:{ manualLeadCategoryId, companyId}
})
    },


    async createBulkManualLead_Csv({ data }) {
        return prisma.manualLeads.createMany({
            data
        })
    },


    async delete_ManualLead({ manualLeadId }) {
        console.log("inside deleted manual lead")
        return prisma.manualLeads.delete({
            where: { id: manualLeadId }
        })
    },

    async update_ManualLead({  manualLeadId, updatedData }) {
        return prisma.manualLeads.update({
            where: { id: manualLeadId },

            data:
                updatedData,
        })
    },
    // async getAllLeadCount(dayStart,dayEnd, companyId) {
    //     return prisma.leads.count({
    //   where:{createdAt:{gte:dayStart, lte:dayEnd}, companyId}
    //     })
    // },

    async findManualLead_ById({ manualLeadId }) {

        return prisma.manualLeads.findUnique({
            where: { id: manualLeadId }
        })
    },


    async CheckDuplicates_Csv(results, manualLeadCategoryId) {
        const emails = results.map(r => r.email.toLowerCase());
        const phones = results.map(r => r.phone.toLowerCase());

        return prisma.$queryRaw`
    SELECT 
      JSON_UNQUOTE(JSON_EXTRACT(payload, '$.email')) AS email,
      JSON_UNQUOTE(JSON_EXTRACT(payload, '$.phone')) AS phone
    FROM ManualLeads
    WHERE manualLeadCategoryId = ${manualLeadCategoryId}
      AND (
        JSON_UNQUOTE(JSON_EXTRACT(payload, '$.email')) IN (${Prisma.join(emails)})
        OR JSON_UNQUOTE(JSON_EXTRACT(payload, '$.phone')) IN (${Prisma.join(phones)})
      )
  `;
    },

    async ExportLeadCategory_Specific_CsvLeads({ where, manualLeadCategoryId }) {
        return prisma.manualLeads.findMany({
            where: { manualLeadCategoryId: manualLeadCategoryId, ...where },
           
        })

    },

  

         async ExportAll_Manual_CsvLeads({ where}) {
        return prisma.manualLeads.findMany({
            where: { ...where },
           
        })

    },

}

module.exports = ManualLeadsRepository


