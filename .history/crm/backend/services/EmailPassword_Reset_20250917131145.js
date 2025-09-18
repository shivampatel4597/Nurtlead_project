const transporter = require('../config/EmailConfig');

const EmailPassword_Reset = async (email, resetUrl) => {
  try {
    

    const mailOptions = {
      from: `"Scalo Support"  <${process.env.SMTP_USER}>`, // Make sure this domain is verified
      to: email,
      subject: 'Your link for Password Reset',
      text: `Hello,

You requested to reset your password. Please use the following reset link:

Link: ${resetUrl}

This Reset Link will expire in 5 minutes. If you did not request this, please ignore this email.

Thanks,
Scalo Team`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.5; color: #333;">
          <h2>Password Reset Link</h2>
          <p>Hello,</p>
          <p>You requested to reset your password. Use the following link to proceed:</p>
          <p style="font-size: 10px; font-weight: bold; color: #1a73e8;">${resetUrl}</p>
          <p>This OTP will expire in 5 minutes. If you did not request this, please ignore this email.</p>
          <br/>
          <p>Thanks,<br/>Scalo Team</p>
        </div>
      `,
      headers: {
        'X-Priority': '1', // high priority
        'X-Mailer': 'Scalo Mailer'
      }
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    return info;

  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

module.exports = EmailPassword_Reset;
