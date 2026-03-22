const { emailQueue, emailEventQueue } = require('../queues/emailQueue');
const UserAuthRepository = require('../repositories/userAuthRepository')
const emailRepository = require('../repositories/emailRepository')
const LeadsService = require("../services/leadsService")
const ManualLeadsService = require("../services/manualLeadsService")
const SubmissionService = require("../services/submissionService")
const ManualCustomer_Service = require("../services/manualCustomerService")
const { htmlToText } = require("html-to-text");
const CustomerService = require('./customerService');
const axios = require('axios');
const sesClient = require('../config/sesclient')
const { VerifyEmailIdentityCommand, GetIdentityVerificationAttributesCommand, VerifyDomainIdentityCommand, VerifyDomainDkimCommand } = require('@aws-sdk/client-ses');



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

  async deleteEmailCampaign({ userId, campaignId }) {



    try {

      const User = await UserAuthRepository.findById(userId);
      if (!User && !campaignId) throw new Error("User or campaign not found");



      const campaign = await emailRepository.deleteCampaign({ campaignId })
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
      if (!emailTemplateId || !campaignId) {
        throw new Error("campignId or templateId is missing")
      }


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
  async updateEmailTemplate(userId, html, design, templateId) {



    try {

      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");

      const templateDetails = {
        html, design,
      }

      const template = await emailRepository.updateEmailTemplate(templateDetails, templateId)
      return template

    } catch (error) {
      console.error("Error editing email template:", error.message);
      throw new Error(error.message || "Failed to edit template");
    }

  },

  async getAllCampaigns({ userId }) {
    try {


      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");

      const campaignList = await emailRepository.companyCampaigns({ companyId: User.companyId })

      return campaignList

    } catch (error) {
      console.error("Error fetching campaign list:", error.message);
      throw new Error(error.message || "Failed to fetch campaign list");
    }

  },

  async saveCampaigns({ userId }) {
    try {


      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");

      const campaignList = await emailRepository.companyCampaigns({ companyId: User.companyId })

      return campaignList

    } catch (error) {
      console.error("Error fetching campaign list:", error.message);
      throw new Error(error.message || "Failed to fetch campaign list");
    }

  },

  async companyVerifiedMails({ userId }) {
    try {


      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");

      const emailList = await emailRepository.companyVerifiedMails({ companyId: User.companyId })

      return emailList

    } catch (error) {
      console.error("Error fetching verified emails:", error.message);
      throw new Error(error.message || "Failed to fetch verified emails");
    }

  },

  async companyVerifiedDomains({ userId }) {
    try {


      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");

      const domainList = await emailRepository.companyVerifiedDomains({ companyId: User.companyId })

      return domainList

    } catch (error) {
      console.error("Error fetching verified domains:", error.message);
      throw new Error(error.message || "Failed to fetch verified domains");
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
      // ----------------- TEMPLATE -----------------
      const template = await emailRepository.findEmailTemplate_ById({
        templateId: Number(payload.templateId),
      });

      if (!template) throw new Error("Email template not found");

      const emailFormat = {
        subject: payload.subject,
        htmlTemplate: template.html,
        plainText: htmlToText(template.html),
      };

      // ----------------- EXTRACT EMAILS -----------------
      let emails = [];
      const category = payload.data;

      switch (payload.categoryType) {

        // ---------------- SUBMISSIONS ----------------
        case "Workflow_Submission_Category": {
          if (category.id === "all") {
            const { submission } =
              await SubmissionService.GetAllWorkflow_Submissions({
                companyId: payload.companyId,
              });

            emails = submission?.map(s => s.payload.email).filter(Boolean);
          } else {
            const { companySubmission } =
              await SubmissionService.getWorkflowSubmissions({
                workflowId: Number(category.id),
                companyId: Number(payload.companyId),
              });

            emails = companySubmission?.map(s => s.payload.email).filter(Boolean);
          }
          break;
        }

        // ---------------- WORKFLOW LEADS ----------------
        case "Workflow_Lead_Category": {
          if (category.id === "all") {
            const { leads } = await LeadsService.GetAllWorkflow_Leads({
              companyId: payload.companyId,
            });

            emails = leads?.map(l => l.payload.email).filter(Boolean);
          } else {
            const { companyLeads } =
              await LeadsService.getWorkflowLeads({
                workflowId: Number(category.id),
                companyId: Number(payload.companyId),
              });

            emails = companyLeads?.map(l => l.payload.email).filter(Boolean);
          }
          break;
        }

        // ---------------- MANUAL LEADS ----------------
        case "Manual_Lead_Category": {
          if (category.id === "all") {
            const { manualLeads } = await ManualLeadsService.GetAllManual_Leads({
              companyId: payload.companyId,
            });

            emails = manualLeads?.map(l => l.payload.email).filter(Boolean);
          } else {
            const { companyManualLeads } =
              await ManualLeadsService.getManualCategory_Leads({
                manualLeadCategoryId: Number(category.id),
                companyId: Number(payload.companyId),
              });

            emails = companyManualLeads?.map(l => l.payload.email).filter(Boolean);
          }
          break;
        }

        // ---------------- WORKFLOW CUSTOMERS ----------------
        case "Workflow_Customer_Category": {
          if (category.id === "all") {
            const { customers } =
              await CustomerService.GetAllWorkflow_Customers({
                companyId: payload.companyId,
              });

            emails = customers.map(c => c.payload.email).filter(Boolean);
          } else {
            const { companyCustomers } =
              await CustomerService.getWorkflowCustomers({
                workflowId: Number(category.id),
                companyId: Number(payload.companyId),
              });

            emails = companyCustomers.map(c => c.payload.email).filter(Boolean);
          }
          break;
        }

        // ---------------- MANUAL CUSTOMERS ----------------
        case "Manual_Customer_Category": {
          if (category.id === "all") {
            const { manualCustomers } = await ManualCustomer_Service.GetAllManual_Customers({
              companyId: payload.companyId,
            });

            emails = manualCustomers?.map(c => c.payload.email).filter(Boolean);
          } else {
            const { Manual_Customers } =
              await ManualCustomer_Service.getManualCustomers({
                manualLeadCategoryId: Number(category.id),
                companyId: Number(payload.companyId),
              });

            emails = Manual_Customers?.map(c => c.payload.email).filter(Boolean);
          }
          break;
        }

        default:
          throw new Error(`Invalid categoryType: ${payload.categoryType}`);
      }


      // filter duplicate emails

      emails = Array.from(
        new Set(
          emails
            .map(email => email?.trim().toLowerCase())
            .filter(Boolean)
        )
      );
      // console.log("EMAILS =>", emails);

      // ----------------- VALIDATION -----------------
      if (!emails || emails.length === 0) {
          return {
        success: false,
        message: "No emails found to be send.",
      };
      }


      // ----------------- QUEUE EMAILS -----------------
      for (const email of emails) {
        await emailRepository.CampaignEmail({
          campaignId: payload.campaignId,
          email,
          status: "queued"
        });

        await emailQueue.add(
          "sendEmail",
          {
            campaignId: payload.campaignId,
            companyId: payload.companyId,
            fromEmail: payload.fromEmail,
            email,
            subject: emailFormat.subject,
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

      await emailRepository.updateCampaign({
        campaignId: payload.campaignId,
        data: { totalMails: emails.length }
      });

      return {
        success: true,
        message: `${emails.length} emails added to queue.`,
      };

    } catch (error) {
      console.error("Error in sendBulkEmails():", error);
      throw error;
    }
  }
  ,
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
  },

  async ses_email_verification_request({ userId, email }) {
    // 1️⃣ Validate user
    const User = await UserAuthRepository.findById(userId);
    if (!User) throw new Error("User not found");

    // 2️⃣ Check existing state (optional but useful for message)
    const existingMail = await emailRepository.existingVerifiedMail({
      companyId: User.companyId,
      email,
    });

    // 3️⃣ Already verified → return DB row
    if (existingMail?.isVerified) {
      return {
        message: "Email already verified",
        data: existingMail,
      };
    }

    // 4️⃣ Send SES verification email
    const cmd = new VerifyEmailIdentityCommand({
      EmailAddress: email,
    });

    const sesRes = await sesClient.send(cmd);

    if (sesRes.$metadata.httpStatusCode !== 200) {
      throw new Error("Failed to send verification email");
    }

    // 5️⃣ UPSERT → always returns DB row
    const verifiedEmail = await emailRepository.sendEmailVerification({
      companyId: User.companyId,
      email,
    });

    return {
      message: existingMail
        ? "Verification email re-sent"
        : "Verification email sent",
      data: verifiedEmail,
    };
  }

  ,

  async ses_email_verification_status({ userId, email }) {
    // 1️⃣ Validate user
    const user = await UserAuthRepository.findById(userId);
    if (!user) throw new Error("User not found");

    // 2️⃣ Call SES
    const cmd = new GetIdentityVerificationAttributesCommand({
      Identities: [email],
    });

    const result = await sesClient.send(cmd);

    // 3️⃣ Extract verification status safely
    const verificationData =
      result?.VerificationAttributes?.[email];

    const status = verificationData?.VerificationStatus;


    if (!status) {
      return {
        success: false,
        message: "Email not found in SES",
      };
    }


    let updatedMail;

    // 4️⃣ If verified → ONE DB UPDATE
    if (status === "Success") {
      updatedMail = await emailRepository.updateVerifiedMail({
        companyId: user.companyId,
        email,
      });
    }

    // 5️⃣ Clean response to frontend
    return {
      success: true,
      email,
      status,
      updatedMail,
    };
  }
  ,

  async sesDomainVerificationRequest({ userId, domain }) {

    try {
      // 1️⃣ Validate user
      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");
      if (!domain) throw new Error("domain  not found");

      // 2️⃣ Check existing state (optional but useful for message)
      const existingDomain = await emailRepository.existingVerifiedDomain({
        companyId: User.companyId,
        domain,
      });

      // 3️⃣ Already verified → return DB row
      if (existingDomain?.isVerified) {
        return {
          message: "Domain already verified",
          data: existingDomain,
        };
      }

      // 4️⃣ Send SES to generate verfication token for domain
      const identityRes = await sesClient.send(
        new VerifyDomainIdentityCommand({
          Domain: domain
        })
      )

      const txtRecord = {
        type: "TXT",
        name: "_amazonses",
        value: identityRes.VerificationToken
      };

      // 5. Ask SES to generate DKIM tokens
      const dkimRes = await sesClient.send(
        new VerifyDomainDkimCommand({
          Domain: domain
        })
      )



      const dkimRecords = dkimRes.DkimTokens.map(token => ({
        type: "CNAME",
        name: `${token}._domainkey`,
        value: `${token}.dkim.amazonses.com`
      }));

      // 6. SPF record (static – SES doesn't generate)
      const spfRecord = {
        type: "TXT",
        name: "@",
        value: "v=spf1 include:amazonses.com ~all"
      };

      // 5️⃣ UPSERT → always returns DB row
      const verifiedDomain = await emailRepository.sendDomainVerification({
        companyId: User.companyId,
        domain,
      });

      // console.log(verifiedDomain)

      // 4. Send DNS records to frontend
      return ({
        success: true,
        domain,
        dnsRecords: [txtRecord, ...dkimRecords, spfRecord],
        data: verifiedDomain
      })
    }
    catch (error) {
      throw new Error(error);
    }

  }

  ,
  async sesDomainverification_status({ userId, domain }) {
    // 1️⃣ Validate user
    const user = await UserAuthRepository.findById(userId);
    if (!user) throw new Error("User not found");
    if (!domain) throw new Error("Domain not found");


    // 2️⃣ Call SES
    const statusRes = await sesClient.send(
      new GetIdentityVerificationAttributesCommand({
        Identities: [domain],
      })
    )



    // 3️⃣ Extract verification status safely
    const identityStatus =
      statusRes.VerificationAttributes?.[domain]?.VerificationStatus;


    let updatedDomain

    if (identityStatus === "Success") {


      //  If verified → ONE DB UPDATE
      updatedDomain = await emailRepository.updateVerifiedDomain({
        companyId: user.companyId,
        domain,
      });

      return {
        success: true,
        updatedDomain,
        alreadyVerified: true,
        message: "Domain already verified"
      };

    } else {
      return {
        success: false,
        domain,
        alreadyVerified: false,
        message: "Domain not verified"
      }



    }





  },

  async sesEmail_Unsubscribe({ email, companyId }) {
    try {
      if (!email || !companyId) {
        throw new Error("email and companyId both required")
      }


      console.log(email , companyId)
    } catch (error) {
      throw new Error(error)
    }
  }
}

module.exports = EmailServices;
