const { emailQueue, emailEventQueue } = require('../queues/emailQueue');
const UserAuthRepository = require('../repositories/userAuthRepository')
const emailRepository = require('../repositories/emailRepository')
const LeadsService = require("../services/leadsService")
const ManualLeadsService = require("../services/manualLeadsService")
const SubmissionService = require("../services/submissionService")
const { htmlToText } = require("html-to-text");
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
      console.error("Error creating campaign:", error.message);
      throw new Error(error.message || "Failed to create campaign");
    }

  },

  async editEmailCampaign({ userId, emailTemplateId, campaignId }) {



    try {

      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");


      const campaign = await emailRepository.editEmailCampaign({ emailTemplateId, campaignId })
      return campaign

    } catch (error) {
      console.error("Error editing campaign:", error.message);
      throw new Error(error.message || "Failed to edit campaign");
    }

  },

  async createEmailTemplate(userId, html, design, templateName) {



    try {

      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");

      const templateDetails = {
        companyId: User.companyId, html, design, name: templateName, isCreated: true
      }

      const template = await emailRepository.createEmailTemplate(templateDetails)
      return template

    } catch (error) {
      console.error("Error creating email template:", error.message);
      throw new Error(error.message || "Failed to create template");
    }

  },

  async getAllCampaigns({ userId }) {
    try {


      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");

      const campaignList = await emailRepository.companyCampaigns({ companyId: User.companyId })
console.log(campaignList)
      return campaignList

    } catch (error) {
      console.error("Error fetching campaign list:", error.message);
      throw new Error(error.message || "Failed to fetch campaign list");
    }

  },

  async getCompanyEmailTemplates({ userId }) {
    try {


      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");

      const companyTemplates = await emailRepository.companyEmailTemplates({ companyId: User.companyId })
      const defaultTemplates = await emailRepository.companyEmailTemplates({ companyId: null, isCreated: false })

      return {
        companyTemplates, defaultTemplates
      }

    } catch (error) {
      console.error("Error fetching templates:", error.message);
      throw new Error(error.message || "Failed to fetch template list");
    }

  },

  async sendBulkEmails(payload) {

    try {
      // ----------------- PREPARE TEMPLATE -----------------
      const template = await emailRepository.findEmailTemplate_ById({
        templateId: Number(payload.templateId),
      });

      if (!template) throw new Error("Email template not found");

      const emailFormat = {
        subject: payload.subject,
        htmlTemplate: template.html,
        plainText: htmlToText(template.html)
      };

      // ----------------- EXTRACT EMAILS FROM CATEGORY -----------------
      let emails = [];

      switch (payload.categoryType) {
        case "Workflow_Lead_Category": {
          const { workflowLeadCategroy } = payload;

          const { companyLeads } = await LeadsService.getWorkflowLeads({
            workflowId: workflowLeadCategroy.id,
            companyId: workflowLeadCategroy.companyId,
          });

          emails = companyLeads.map((l) => l.payload.email).filter(Boolean);
          // console.log(emails)
          break;
        }

        case "Workflow_Submission_Category": {
          const { workflowSubmissionCategroy } = payload;

          const submissions = await SubmissionService.getWorkflowSubmissions({
            workflowId: workflowSubmissionCategroy.id,
            companyId: workflowSubmissionCategroy.companyId,
          });

          emails = submissions.map((s) => s.email).filter(Boolean);
          break;
        }

        // You can easily re-enable and clean these later
        // case "Manual_Lead_Category": { ... }
        // case "Workflow_Customer_Category": { ... }
        // case "Manual_Customer_Category": { ... }

        default:
          throw new Error(`Invalid categoryType: ${payload.categoryType}`);
      }

      // ----------------- VALIDATION -----------------
      if (!emails || emails.length === 0) {
        throw new Error("No emails found to send.");
      }

      // console.log(`[EMAIL BROADCAST] Category: ${payload.categoryType}`);
      // console.log(`[EMAIL BROADCAST] Total Emails: ${emails.length}`);

      await emailRepository.updateCampaign({ campaignId: payload.campaignId, data: { status: "RUNNING" } })
      // ----------------- QUEUE EMAILS -----------------
      for (const email of emails) {
        await emailRepository.CampaignEmail({campaignId:payload.campaignId, email, status:"queued"})
        await emailQueue.add(
          "sendEmail",
          {
            campaignId: payload.campaignId, companyId: payload.companyId,
            email,
            subject: payload.subject,
            htmlTemplate: emailFormat.htmlTemplate,
            plainText: emailFormat.plainText,
          },
          {
            attempts: 5,
            backoff: { type: "exponential", delay: 5000 },
            removeOnComplete: true,
            removeOnFail: false,
          }
        );
      }

        await emailRepository.updateCampaign({ campaignId: payload.campaignId, data: { totalMails: emails.length } })

      return {
        success: true,
        message: `${emails.length} emails added to queue.`,
      };
    } catch (error) {
      console.error("Error in sendBulkEmails():", error);
      throw error;
    }
  },



  async handleBulkEmail_logs({ messageType, payload }) {
    try {

      // ---------- SUBSCRIPTION CONFIRM ---------- //
      if (messageType === "SubscriptionConfirmation") {
        console.log("SNS SubscriptionConfirmation received");
        await axios.get(payload.SubscribeURL);
        return { status: "confirmed" };
      }

      // ---------- SNS NOTIFICATION ---------- //
      if (messageType === "Notification") {

        let event = null;

        // SNS wrapped (payload.Message is string)
        if (payload.Message && typeof payload.Message === "string") {
          try {
            event = JSON.parse(payload.Message);
          } catch (e) {
            console.error("❌ JSON parse error:", e.message);
          }
        }

        // RAW SES event (eventType directly available)
        if (!event && payload.eventType) {
          event = payload;
        }

        if (!event) {
          console.error("❌ Invalid SES Notification Format", payload);
          return { status: "invalid-format" };
        }

        // Extract data
        const { eventType, mail, bounce, complaint, delivery } = event;

        const to = mail?.destination?.[0];
        const companyId = mail?.tags?.companyId?.[0] || null;
        const campaignId = mail?.tags?.campaignId?.[0] || null;
        const messageId = mail?.messageId;

        console.log("📩 SES EVENT:", { eventType, to, companyId, campaignId, messageId });

        // ---------- ADD EVENT INTO QUEUE ---------- //
        await emailEventQueue.add("logEvent", {
          eventType,
          to,
          companyId,
          campaignId,
          messageId,
          rawEvent: event,     // Keep access to full event
        }, {
          attempts: 1,
          removeOnComplete: true,
          removeOnFail: true,
        });

        return { status: "queued", eventType };
      }

      return { status: "ignored" };

    } catch (error) {
      console.error("❌ SNS ERROR:", error.message);
      return { status: "error", error: error.message };
    }
  }




};

module.exports = EmailServices;
