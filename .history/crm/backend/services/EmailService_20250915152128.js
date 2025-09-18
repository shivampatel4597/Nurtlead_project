const transporter = require('../config/EmailConfig')
const fetch = require('node-fetch')



const sendIndividualEmail = async (emails, subject, htmlTemplate, text)=>{
    console.log("reaching here", emails)
//  const validEmails = [];
//     try{
//     for (const email of emails){
//     const verifyEmail = await fetch(
//     `https://api.hunter.io/v2/email-verifier?email=${encodeURIComponent(email)}&api_key=${process.env.HUNTER_API_KEY}`
//   );

//     const data = await verifyEmail.json();
    
//     if(data.data.result === "deliverable"){
//   validEmails.push(email)
//     }
//     }
   

//     }
//  catch(error){
//   console.error(`Error verifying:`, error.message);
//     }
  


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