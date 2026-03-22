const createPasswordResetEmailBody = (resetUrl) => {
  return {
    text: `Hello,

You requested to reset your password. Please use the following reset link:

Link: ${resetUrl}

This Reset Link will expire in 5 minutes. If you did not request this, please ignore this email.

Thanks,
Nurtlead Team`,

    html: `
      <div style="font-family: sans-serif; line-height: 1.5; color: #333; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 24px;">Password Reset</h1>
        </div>
        
        <div style="padding: 30px; background: #f9f9f9;">
          <h2 style="color: #333; margin-top: 0;">Hello,</h2>
          <p style="margin-bottom: 20px; font-size: 16px;">
            You requested to reset your password. Click the button below to proceed:
          </p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}" 
               style="background: #667eea; color: white; padding: 12px 30px; 
                      text-decoration: none; border-radius: 5px; font-weight: bold;
                      display: inline-block; font-size: 16px;">
              Reset Password
            </a>
          </div>
          
          <p style="color: #666; font-size: 14px; margin-top: 20px;">
            Or copy and paste this link into your browser:
          </p>
          <div style="background: white; padding: 15px; border-left: 4px solid #667eea; 
                      word-break: break-all; font-size: 12px; color: #555; 
                      margin: 10px 0; border-radius: 3px;">
            ${resetUrl}
          </div>
          
          <div style="background: #fff3cd; border: 1px solid #ffeaa7; 
                      padding: 15px; border-radius: 5px; margin-top: 25px;">
            <p style="color: #856404; margin: 0; font-size: 14px;">
              ⚠️ <strong>Important:</strong> This link will expire in <strong>5 minutes</strong>.
              If you didn't request this password reset, please ignore this email.
            </p>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
            <p style="color: #777; font-size: 14px; margin: 0;">
              If you're having trouble clicking the button, copy and paste the URL above into your web browser.
            </p>
          </div>
        </div>
        
        <div style="background: #f1f1f1; padding: 20px; text-align: center; color: #666; font-size: 12px;">
          <p style="margin: 0 0 10px 0;">Thanks,</p>
          <p style="margin: 0; font-weight: bold;">Nurtlead Team</p>
          <p style="margin: 10px 0 0 0; font-size: 11px;">
            This is an automated message, please do not reply to this email.
          </p>
        </div>
      </div>
    `
  };
};

module.exports = createPasswordResetEmailBody;