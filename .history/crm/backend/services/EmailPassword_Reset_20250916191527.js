const transporter = require('../config/EmailConfig')
const fetch = require('node-fetch')



const EmailPassword_Reset = async (email, otp)=>{
    console.log("reaching here", email, otp)



//   const mailOptions = {
//     from : "Scalo.websoicate.in",
//     to:email,
//     subject,
//     html:htmlTemplate,
//     text
//   }

//   const info = await transporter.sendMail(mailOptions)
//   console.log("info",info)
//   return info
}

module.exports = EmailPassword_Reset