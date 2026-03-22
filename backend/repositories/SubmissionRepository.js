const prisma = require("../config/prisma")



const SubmissionRepository = {
    async totalSubmissons(){
        return prisma.submission.count();
    },

    async getAllSubmissionsCount(dayStart, dayEnd, companyId) {
        return prisma.submission.count({ where: { createdAt: { gte: dayStart, lte: dayEnd }, companyId } })
    },


    async getSubmissionsDetail(dayStart, dayEnd, companyId) {

        return prisma.submission.findMany({ where: { createdAt: { gte: dayStart, lte: dayEnd }, companyId } })
    },

  async ExportWorkflow_Specific_CsvSubmissions({ where, workflowId }) {
        return prisma.submission.findMany({
            where: { workflowId: workflowId, ...where },
           
        })

    },

           async getWorkflowSubmission({workflowId, companyId}){
return prisma.submission.findMany({
  where:{workflowId, companyId}
})
    },



    async createSubmission({ data }) {
        return prisma.submission.create({
            data
        })
    },

    async findSubmissionById({ submissionId }) {

        return prisma.submission.findUnique({
            where: { id: submissionId }
        })
    },


    async updateSubmission({ submissionId, updatedData }) {

        return prisma.submission.update({
            where: { id: submissionId },

            data:
                updatedData,
        })
    },

    async deleteSubmission({ submissionId }) {

        return prisma.submission.delete({
            where: { id: submissionId }
        })
    },


}
module.exports = SubmissionRepository