const prisma = require("../config/prisma")
const { Prisma } = require('@prisma/client');
const LeadsRepository = {

   async Total_Leads(){
        return prisma.leads.count();
    },


    async createLead({ data }) {
        return prisma.leads.create({
            data
        })
    },


       async getWorkflowLeads({workflowId, companyId}){
return prisma.leads.findMany({
  where:{workflowId, companyId}
})
    },


    async createBulkLead_Csv({ data }) {
        return prisma.leads.createMany({
            data
        })
    },
    async deleteLead({ leadId }) {
        console.log("inside deleted lead")
        return prisma.leads.delete({
            where: { id: leadId }
        })
    },
    async updateLead({ leadId, updatedData }) {
        return prisma.leads.update({
            where: { id: leadId },

            data:
                updatedData,
        })
    },
    async getAllLeadCount(dayStart,dayEnd, companyId) {
        return prisma.leads.count({
      where:{createdAt:{gte:dayStart, lte:dayEnd}, companyId}
        })
    },

    async findLeadById({ leadId }) {

        return prisma.leads.findUnique({
            where: { id: leadId }
        })
    },

    async CheckDuplicates_Csv(results, workflowId) {
        const emails = results.map(r => r.email.toLowerCase());
        const phones = results.map(r => r.phone.toLowerCase());

        return prisma.$queryRaw`
    SELECT 
      JSON_UNQUOTE(JSON_EXTRACT(payload, '$.email')) AS email,
      JSON_UNQUOTE(JSON_EXTRACT(payload, '$.phone')) AS phone
    FROM Leads
    WHERE workflowId = ${workflowId}
      AND (
        JSON_UNQUOTE(JSON_EXTRACT(payload, '$.email')) IN (${Prisma.join(emails)})
        OR JSON_UNQUOTE(JSON_EXTRACT(payload, '$.phone')) IN (${Prisma.join(phones)})
      )
  `;
    },

    async ExportWorkflow_Specific_CsvLeads({ where, workflowId }) {
        return prisma.leads.findMany({
            where: { workflowId: workflowId, ...where },
           
        })

    },


     async ExportAll_Workflow_CsvLeads({ where}) {
        return prisma.leads.findMany({
            where: { ...where },
           
        })

    },

}

module.exports = LeadsRepository


