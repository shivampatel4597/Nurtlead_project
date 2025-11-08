const EmailService = require('../../services/EmailService');

const handleSendEmail = async (req, res) => {
  try {
    const { emails, subject, message } = req.body;
    console.log(emails)

    if (!emails || !subject || !message) {
      return res.status(400).json({ error: "Missing fields" });
    }

    // Plain text fallback version
    const plainText = `
${subject}

${message}

Best regards,
Websociate Team
https://websociate.in | support@websociate.in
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
      <p>Best regards,<br>Websociate Team</p>
      <p><a href="https://websociate.in">websociate.in</a> | Contact: support@websociate.in</p>
    </div>
  </div>
</body>
</html>
`;

    const result = await EmailService(emails, subject, htmlTemplate, plainText);
    res.json({ success: true, messageId: result.messageId });

  } catch (err) {
    console.error("Error sending email:", err);
    res.status(500).json({ error: "Email sending failed" });
  }
};

module.exports = handleSendEmail;
