const { trusted } = require("mongoose")
const prisma = require("../config/prisma")



const workflowRepository = {

    async findWorkflowById(workflowId) {
        return prisma.workflow.findUnique({
            where: { id: workflowId },
            include: {
                leadFieldMappingConfig: true,

            }


        }
        )
    },

    async createWorkflow(worflowDetails) {
        return prisma.workflow.create({
            data: worflowDetails
        })
    },
    async updateWorkflow({ workflowId, update }) {
        return prisma.workflow.update({
            where: { id: workflowId },
            data: update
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
  // 1️⃣ Check if mapping already exists
  const existing = await prisma.fieldMappingsConfig.findUnique({
    where: { triggerConfigId }
  });

  if (existing) return existing;

  // 2️⃣ Create new mapping if not found
  return prisma.fieldMappingsConfig.create({
    data: {
      triggerConfigId,
      fields: null,   // ← important if field is required or needed later
    }
  });
}

    ,

    async updateWebhookPayloadMapping({ fieldMappingsConfigId, mappedFields }) {
        return prisma.fieldMappingsConfig.update({
            where: { id: fieldMappingsConfigId },
            data: { fields: mappedFields, isActive: true }
        })
    }


}

module.exports = workflowRepository