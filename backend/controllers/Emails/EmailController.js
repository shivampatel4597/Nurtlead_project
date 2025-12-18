const EmailService = require('../../services/emailServices');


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

      const result = await EmailService.deleteEmailCampaign({userId, campaignId:Number(id)});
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

  async fetchVerifiedMails(req, res) {
    try {
      const userId = Number(req.user.id)
      const result = await EmailService.companyVerifiedMails({ userId })
      res.json({
        success: true,
        result
      })

    } catch (error) {
      console.error("error verifiying mail status:", error);
      res.status(500).json({ error: "Email status verification failed" });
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
    // console.log("hitting this", req.body)
    try {
      const payload = req.body


      if (!payload.categoryType) {
        return res.status(400).json({ error: "lead category not mentioned" });
      }

      // Plain text fallback version
      //       const plainText = `
      // ${subject}

      // ${message}

      // Best regards,
      // Websociate Team
      // https://nurtlead.com | support@websociate.in
      //     `.trim();

      //       // HTML version
      //       const htmlTemplate = `
      // <!DOCTYPE html>
      // <html>
      // <head>
      //   <meta charset="UTF-8">
      //   <title>${subject}</title>
      //   <style>
      //     body { font-family: Arial, sans-serif; color: #333; line-height: 1.5; }
      //     .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; }
      //     .header { text-align: center; margin-bottom: 20px; }
      //     .footer { font-size: 12px; color: #777; text-align: center; margin-top: 20px; }
      //     a { color: #007bff; text-decoration: none; }
      //   </style>
      // </head>
      // <body>
      //   <div class="container">
      //     <div class="header">
      //       <h2>Websociate</h2>
      //     </div>
      //     <h3>${subject}</h3>
      //     <p>${message}</p>
      //     <div class="footer">
      //       <p>Best regards,<br>Nurtlead Team</p>

      //     </div>
      //   </div>
      // </body>
      // </html>
      // `;

      const result = await EmailService.sendBulkEmails(payload);
      res.json({ success: true, messageId: result });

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


}



module.exports = EmailController;
