const emailQueue = require('../queues/emailQueue');
const UserAuthRepository = require('../repositories/userAuthRepository')
const emailRepository = require('../repositories/emailRepository')
const EmailServices = {
  async createEmailCampaign(userId, title) {



    try {

      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");
      const campaignDetails = {
        companyId: User.companyId, title
      }

      const campaign = await emailRepository.createCampaign(campaignDetails)
      return campaign

    } catch (error) {
      console.error("Error creating workflow:", error.message);
      throw new Error(error.message || "Failed to create workflow");
    }

  },

  async getAllCampaigns({ userId }) {
    try {


      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");

      const campaignList = await emailRepository.companyCampaigns({ companyId: User.companyId })
      // console.log("workflowlist is", workflowList)
      return campaignList

    } catch (error) {
      console.error("Error fetching campaign list:", error.message);
      throw new Error(error.message || "Failed to fetch campaign list");
    }

  },

  async sendBulkEmails(emails, subject, htmlTemplate, plainText) {

    for (const email of emails) {
      await emailQueue.add(
        'sendEmail',
        { email, subject, htmlTemplate, plainText },
        {
          attempts: 5,
          backoff: { type: 'exponential', delay: 5000 },
          removeOnComplete: true,
          removeOnFail: false,
        }
      );
    }
  },
};

module.exports = EmailServices;
