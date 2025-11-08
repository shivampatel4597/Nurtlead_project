const transporter = require('../config/EmailConfig')
const fetch = require('node-fetch')



const sendIndividualEmail = async (emails, subject, htmlTemplate, text)=>{
    console.log("reaching here", emails)



  const mailOptions = {
    from : `"Websociate"  <${process.env.SMTP_USER}>`,
    to:emails,
    subject,
    html:htmlTemplate,
    text
  }

  const info = await transporter.sendMail(mailOptions)
  console.log("info",info)
  return info
}

module.exports = sendIndividualEmail