const { trusted } = require("mongoose")
const prisma = require("../config/prisma")



const emailRepository = {

    async findEmailCampaign_ById(workflowId) {
        return prisma.workflow.findUnique({
            where: { id: workflowId },
            include: {
                leadFieldMappingConfig: true,

            }


        }
        )
    },

    async createCampaign(campaignDetails) {
        return prisma.emailCampaign.create({
            data: campaignDetails
        })
    },
async companyCampaigns({companyId}){
   return prisma.emailCampaign.findMany({
            where: { companyId }
                
      
            
                
             })
    
},



    async updateWorkflow({ workflowId, appConnectionId }) {
        return prisma.workflow.update({
            where: { id: workflowId },
            data: { appConnectionId }
        })
    },




    async createAppConnection(appDetails) {
        return prisma.appConnection.create({
            data: appDetails
        })
    },
    async createWebhookConnection(webHookDetails) {
        return prisma.triggerConfig.create({
            data: webHookDetails
        })
    },

    async getAllWorkflows({ userId }) {
        return prisma.workflow.findMany({
            where: { userId },
            include: {
                triggerConfig: {
                    include: {
                        fieldMappings: true
                    }
                },
                AppConnection: {
                    select: {
                        id: true,
                        isActive: true,
                        app: {
                            select: {
                                id: true,
                                name: true,
                                iconUrl: true,
                                category: true,
                                appEvent: true
                            }
                        }
                    }
                },
                submission: true,
                leads: true,
                leadFieldMappingConfig: true

            }
        })
    },

    async findTriggerConfigId(webhookSecret) {
        return prisma.triggerConfig.findFirst({
            where: { webhookSecret },
            include: { fieldMappings: true }
        })
    },

    async wehookPayloadMapping({ triggerConfigId }) {
        return prisma.fieldMappingsConfig.create({
            data: { triggerConfigId },

        })
    }
    ,

    async updateWebhookPayloadMapping({ fieldMappingsConfigId, mappedFields }) {
        return prisma.fieldMappingsConfig.update({
            where: { id: fieldMappingsConfigId },
            data: { fields: mappedFields, isActive: true }
        })
    }


}

module.exports = emailRepository