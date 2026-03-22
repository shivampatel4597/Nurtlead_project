const prisma = require("../config/prisma")



const ManualLeadsCategory_Repository = {


    async Manual_leadCategory_addColumn({ manualLeadCategoryId, fields }) {
        return prisma.manualLeadsFieldMappingsConfig.create({
            data: { manualLeadCategoryId, fields }
        })
    },

        async Update_manualLeadsFieldMap_columns({ manualLeadCategoryId, fields }) {
        return prisma.manualLeadsFieldMappingsConfig.update({
            where: { id: manualLeadCategoryId },
            data: { fields }
        })
    },

    async findById(manualLeadCategoryId) {
        return prisma.manualLeadCategory.findUnique({
            where: { id: manualLeadCategoryId },
            include: {
                manualLeadsFieldMappingConfig: true,
            }
        })
    },

    async createManualLead_Category(manualLeadcategory_Details) {
        // console.log(manualLeadcategory_Details)
        return prisma.manualLeadCategory.create({
            data: manualLeadcategory_Details
        });
    },





    // async updateWorkflow({ workflowId, appConnectionId }) {
    //     return prisma.workflow.update({
    //         where: { id: workflowId },
    //         data: { appConnectionId }
    //     })
    // },






    // async getAllWorkflows({ userId }) {
    //     return prisma.workflow.findMany({
    //         where: { userId },
    //         include: {
    //             triggerConfig: {
    //                 include: {
    //                     fieldMappings: true
    //                 }
    //             },
    //             AppConnection: {
    //                 select: {
    //                     id: true,
    //                     isActive: true,
    //                     app: {
    //                         select: {
    //                             id: true,
    //                             name: true,
    //                             iconUrl: true,
    //                             category: true,
    //                             appEvent: true
    //                         }
    //                     }
    //                 }
    //             },
    //             submission: true,
    //             leads: true,
    //             leadFieldMappingConfig: true

    //         }
    //     })
    // },



    // async ManualLeadCategory_PayloadMapping({ triggerConfigId }) {
    //     return prisma.manualleadsfieldmappingsconfig.create({
    //         data: { triggerConfigId },

    //     })
    // }
    // ,

    // async updateWebhookPayloadMapping({ fieldMappingsConfigId, mappedFields }) {
    //     return prisma.fieldMappingsConfig.update({
    //         where: { id: fieldMappingsConfigId },
    //         data: { fields: mappedFields, isActive: true }
    //     })
    // }


}

module.exports = ManualLeadsCategory_Repository