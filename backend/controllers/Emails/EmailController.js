const EmailService = require('../../services/emailServices');
const emailRepository = require('../../repositories/emailRepository')

const EmailController = {
  async createCampaign(req, res) {
    try {
      const userId = parseInt(req.user.id, 10)

      const { title } = req.body;


      if (!title) {
        return res.status(400).json({ error: "Missing fields" });
      }

      const result = await EmailService.createEmailCampaign(userId, title);
      res.json({ success: true, result });

    } catch (err) {
      console.error("Error creating campaign:", err);
      res.status(500).json({ error: "Campaign creation failed" });
    }
  },

  async deleteCampaign(req, res) {
    try {

      const userId = parseInt(req.user.id, 10)

      const { id } = req.params;

      if (!id) {
        return res.status(400).json({ error: "campaign id missing" });
      }

      const result = await EmailService.deleteEmailCampaign({ userId, campaignId: Number(id) });
      res.json({ success: true, result });

    } catch (err) {
      console.error("Error deleting campaign:", err);
      res.status(500).json({ error: "Campaign deletion failed" });
    }
  },

  async verifyEmail_req(req, res) {
    try {
      const userId = Number(req.user.id)
      const { email } = req.body
      const result = await EmailService.ses_email_verification_request({ userId, email })
      res.status(200).json({
        success: true,
        result

      })

    } catch (error) {
      console.error("error verifiying mail:", error);
      res.status(500).json({ error: "Email verification failed" });
    }
  },

  async verifyDomain_req(req, res) {
    try {

      const userId = Number(req.user.id)
      const { domain } = req.body
      const result = await EmailService.sesDomainVerificationRequest({ userId, domain })
      res.status(200).json({
        success: true,
        result

      })

    } catch (error) {
      console.error("error verifiying domain:", error);
      res.status(500).json({ error: "Domain verification failed" });
    }
  },

  async fetchVerifiedMails(req, res) {
    try {

      const userId = Number(req.user.id)
      const result = await EmailService.companyVerifiedMails({ userId })
      res.json({
        success: true,
        result
      })

    } catch (error) {
      console.error("error fetching verified mail:", error);
      res.status(500).json({ error: "Email fetching failed" });
    }
  },

  async fetchVerifiedDomains(req, res) {
    try {

      const userId = Number(req.user.id)
      const result = await EmailService.companyVerifiedDomains({ userId })
      console.log(result)
      res.json({
        success: true,
        result
      })

    } catch (error) {
      console.error("error fetching verified domains:", error);
      res.status(500).json({ error: " verified domain fetching failed" });
    }
  },

  async verifyEmail_status(req, res) {
    try {
      const userId = Number(req.user.id)
      const { email } = req.body
      const result = await EmailService.ses_email_verification_status({ userId, email })
      res.json({
        success: true,
        result
      })

    } catch (error) {
      console.error("error verifiying mail status:", error);
      res.status(500).json({ error: "Email status verification failed" });
    }
  },

  async verifyDomain_status(req, res) {
    try {

      const userId = Number(req.user.id)
      const { domain } = req.body
      const result = await EmailService.sesDomainverification_status({ userId, domain })
      res.json({
        result
      })

    } catch (error) {
      console.error("error verifiying domain status:", error);
      res.status(500).json({ error: "Domain status verification failed" });
    }
  },


  async editEmailCampaign(req, res) {
    try {
      console.log("reaching here")
      const userId = parseInt(req.user.id, 10)

      const { templateId, campaignId } = req.body;

      if (!templateId && !campaignId) {
        return res.status(400).json({ error: "Missing fields" });
      }

      const result = await EmailService.editEmailCampaign({ userId, emailTemplateId: templateId, campaignId: Number(campaignId) });
      res.json({ success: true, result });

    } catch (err) {
      console.error("Error editing campaign:", err);
      res.status(500).json({ error: "editing campaign failed" });
    }
  },

  async createEmailTemplate(req, res) {
    try {
      const userId = parseInt(req.user.id, 10)

      const { html, design, templateName } = req.body;



      if (!html && !design) {
        return res.status(400).json({ error: "Missing fields" });
      }

      const result = await EmailService.createEmailTemplate(userId, html, design, templateName);
      res.json({ success: true, result });

    } catch (err) {
      console.error("Error creating email template:", err);
      res.status(500).json({ error: "Template creation failed" });
    }
  },
  async updateEmailTemplate(req, res) {
    try {
      const userId = parseInt(req.user.id, 10)

      const { html, design, templateId } = req.body;



      if (!html && !design && !templateId) {
        return res.status(400).json({ error: "Missing fields" });
      }

      const result = await EmailService.updateEmailTemplate(userId, html, design, templateId);
      res.json({ success: true, result });

    } catch (err) {
      console.error("Error editing email template:", err);
      res.status(500).json({ error: "Template editing failed" });
    }
  },

  async fetchCampaigns(req, res) {

    const userId = parseInt(req.user.id, 10)

    try {
      const result = await EmailService.getAllCampaigns({ userId })
      // console.log(result)
      res.status(200).json({
        success: true,
        message: "user campaigns fetched succesfully",
        result
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching user campaigns",
        error: error.message,
      });
    }
  },

  async fetchEmailTemplates(req, res) {

    const userId = parseInt(req.user.id, 10)

    try {
      const result = await EmailService.getCompanyEmailTemplates({ userId })
      // console.log(result)
      res.status(200).json({
        success: true,
        message: "company templates fetched succesfully",
        result
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching company templates",
        error: error.message,
      });
    }
  },

  async handleSendCampaign_Emails(req, res) {

    try {
      const payload = req.body


      // console.log(payload)

      if (payload.isScheduled) {
        const result = await emailRepository.updateCampaign({
          campaignId: payload.campaignId,
          data: { status: "SCHEDULED", isScheduled: true, payload }
        });
        return res.json({ success: true, messageId: result, message: "Campaign scheduled successfully" });
      } else {
        await emailRepository.updateCampaign({
          campaignId: payload.campaignId,
          data: { status: "RUNNING", payload, emailFrom: payload.fromEmail }
        });
        const result = await EmailService.sendBulkEmails(payload);
        res.json({ success: true, messageId: result });
      }


    } catch (err) {
      console.error("Error sending email:", err);
      res.status(500).json({ error: "Email sending failed" });
    }
  },
  async BulkEmails_SesNotificationsLogs(req, res) {

    console.log("Header:", req.headers["x-amz-sns-message-type"]);


    const messageType =
      req.headers["x-amz-sns-message-type"]

    const payload = req.body;

    const result = await EmailService.handleBulkEmail_logs({
      messageType,
      payload,
    });

    return res.status(200).json(result);
  }
,

async BulkEmails_Unsubscribe(req,res){
  try{
    const {email, companyId} = req.query

    const result = await EmailService.sesEmail_Unsubscribe({email, companyId})
    return res.status(200).json({
      success:true,
      message:"email unsubscribe",
      result
    })

  }catch(error){
      return res.status(500).json({
        success: false,
        message: "Something went wrong while unsubscribe",
        error: error.message,
      });
  }
}

}



module.exports = EmailController;
