const { trusted } = require("mongoose")
const prisma = require("../config/prisma")



const emailRepository = {

  // async findEmailCampaign_ById(workflowId) {
  //     return prisma.workflow.findUnique({
  //         where: { id: workflowId },
  //         include: {
  //             leadFieldMappingConfig: true,

  //         }


  //     }
  //     )
  // },

  async createCampaign({ companyId, title }) {
    return prisma.emailCampaign.create({
      data: {
        title,
        company: {
          connect: { id: companyId }
        }
      }
    })
  },

  async deleteCampaign({ campaignId }) {

    return prisma.emailCampaign.delete({
      where: { id: campaignId }
    })
  },

  async companyVerifiedMails({ companyId }) {
    return prisma.verifiedEmail.findMany({
      where: {
        companyId
      }
    })
  },

  async companyVerifiedDomains({ companyId }) {
    return prisma.verifiedDomain.findMany({
      where: {
        companyId
      }
    })
  },

  async sendEmailVerification({ companyId, email }) {
    return prisma.verifiedEmail.upsert({
      where: {
        companyId_email: {
          companyId,
          email,
        },
      },
      update: {
        // do nothing, but touch updatedAt
      },
      create: {
        companyId,
        email,
        isVerified: false,
      },
    });
  }
  ,
  async existingVerifiedMail({ companyId, email }) {
    return prisma.verifiedEmail.findUnique({
      where: {
        companyId_email: {
          companyId,
          email,
        },
      }
    });
  },

  async sendDomainVerification({ companyId, domain }) {
    return prisma.verifiedDomain.upsert({
      where: {
        companyId_domain: {
          companyId,
          domain,
        },
      },
      update: {
        // do nothing, but touch updatedAt
      },
      create: {
        companyId,
        domain,
        isVerified: false,
      },
    });
  },

  async existingVerifiedDomain({ companyId, domain }) {
    return prisma.verifiedDomain.findUnique({
      where: {
        companyId_domain: {
          companyId,
          domain,
        },
      }
    });
  },

  async updateVerifiedMail({ companyId, email }) {
    return prisma.verifiedEmail.update({
      where: {
        companyId_email: {
          companyId,
          email,
        },
      },
      data: {
        isVerified: true,
      },
    });
  },

  async updateVerifiedDomain({ companyId, domain }) {
    return prisma.verifiedDomain.update({
      where: {
        companyId_domain: {
          companyId,
          domain,
        },
      },
      data: {
        isVerified: true,
      },
    });
  },

  async CampaignEmail({ campaignId, email, status }) {
    return prisma.campaignEmail.create({
      data: {
        campaignId, email, status
      }
    })
  }
  ,
  async updateCampaign({ campaignId, data }) {
    return prisma.emailCampaign.update({
      where: { id: campaignId },
      data
    });
  }
  ,
  async editEmailCampaign({ emailTemplateId, campaignId }) {
    return prisma.emailCampaign.update({
      where: { id: campaignId },
      data: { emailTemplateId }
    })
  },

  async createEmailTemplate(templateDetails) {
    return prisma.emailTemplate.create({
      data: templateDetails
    })
  },

  async updateEmailTemplate(templateDetails, templateId) {
    return prisma.emailTemplate.update({
      where: { id: templateId },
      data: templateDetails
    })
  },

  async findEmailTemplate_ById({ templateId }) {
    return prisma.emailTemplate.findUnique({
      where: { id: templateId }
    }
    )
  },



  async companyEmailTemplates({ isCreated, companyId }) {
    return prisma.emailTemplate.findMany({
      where: { companyId, isCreated }




    })

  },

  // async companyCampaigns({ companyId }) {
  //     return prisma.emailCampaign.findMany({
  //         where: { companyId }




  //     })

  // },


  async companyCampaigns({ companyId }) {
    const campaignsWithStats = await prisma.emailCampaign.findMany({
      where: { companyId },
      include: {
        emaillogs: {
          select: {
            eventType: true
          }
        }
      }
    });

    return campaignsWithStats.map(campaign => {
      const stats = campaign.emaillogs.reduce((acc, log) => {
        const type = log.eventType.toLowerCase();
        acc[type] = (acc[type] || 0) + 1;
        return acc;
      }, {

        delivery: 0,
        bounce: 0,
        complaint: 0,
        open: 0,
        click: 0
      });

      return {
        id: campaign.id,
        title: campaign.title,
        emailTemplateId: campaign.emailTemplateId,
        createdAt: campaign.createdAt,
        updatedAt: campaign.updatedAt,
        status: campaign.status,
        totalMails: campaign.totalMails,
        payload:campaign.payload,
        stats
      };
    });
  }


  // async updateWorkflow({ workflowId, appConnectionId }) {
  //     return prisma.workflow.update({
  //         where: { id: workflowId },
  //         data: { appConnectionId }
  //     })
  // },




  // async createAppConnection(appDetails) {
  //     return prisma.appConnection.create({
  //         data: appDetails
  //     })
  // },
  // async createWebhookConnection(webHookDetails) {
  //     return prisma.triggerConfig.create({
  //         data: webHookDetails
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

  // async findTriggerConfigId(webhookSecret) {
  //     return prisma.triggerConfig.findFirst({
  //         where: { webhookSecret },
  //         include: { fieldMappings: true }
  //     })
  // },

  // async wehookPayloadMapping({ triggerConfigId }) {
  //     return prisma.fieldMappingsConfig.create({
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

module.exports = emailRepository