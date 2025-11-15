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
  }
  ,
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
  
  async handleSendEmail(req, res) {
    try {
      const { emails, subject, message } = req.body;


      if (!emails || !subject || !message) {
        return res.status(400).json({ error: "Missing fields" });
      }

      // Plain text fallback version
      const plainText = `
${subject}

${message}

Best regards,
Websociate Team
https://nurtlead.com | support@websociate.in
    `.trim();

      // HTML version
      const htmlTemplate = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${subject}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #333; line-height: 1.5; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px; }
    .header { text-align: center; margin-bottom: 20px; }
    .footer { font-size: 12px; color: #777; text-align: center; margin-top: 20px; }
    a { color: #007bff; text-decoration: none; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>Websociate</h2>
    </div>
    <h3>${subject}</h3>
    <p>${message}</p>
    <div class="footer">
      <p>Best regards,<br>Nurtlead Team</p>
      
    </div>
  </div>
</body>
</html>
`;

      const result = await EmailService.sendBulkEmails(emails, subject, htmlTemplate, plainText);
      res.json({ success: true, messageId: result });

    } catch (err) {
      console.error("Error sending email:", err);
      res.status(500).json({ error: "Email sending failed" });
    }
  }

}



module.exports = EmailController;
