const { Worker } = require('bullmq');
const IORedis = require('ioredis');
const { SESClient, SendEmailCommand, SendRawEmailCommand } = require('@aws-sdk/client-ses');
const prisma = require('../config/prisma'); // 👈 ADD THIS
const buildRawEmail = require('../utils/BuidlRawEmail')

console.log('DATABASE_URL:', process.env.DATABASE_URL ? '✅ Loaded' : '❌ Missing');
console.log('DATABASE_URL:', process.env.DATABASE_URL)
// Redis connection
const connection = new IORedis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
  password: process.env.REDIS_PASSWORD,
  maxRetriesPerRequest: null,
});

// AWS SES client
const sesClient = new SESClient({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

// Worker
const worker = new Worker(
  'emailQueue',
  async (job) => {
    const { email, fromEmail, subject, htmlTemplate, plainText, companyId, campaignId } = job.data;

    // const params = {
    //   Destination: { ToAddresses: [email] },
    //   Message: {
    //     Body: {
    //       Html: { Data: htmlTemplate },
    //       Text: { Data: plainText || '' },
    //     },
    //     Subject: { Data: subject },
    //   },
    //   Source: fromEmail,
    //   ReplyToAddresses: [fromEmail],
    //   Headers: [{
    //     Name: "List-Unsubscribe",
    //     Value: `<https://backend.nurtlead.com/api/email_unsubscribe?email=${email}&companyId=${companyId}>`
    //   },
    //   {
    //     Name: "List-Unsubscribe-Post",
    //     Value: "List-Unsubscribe=One-Click",
    //   }],
    //   ConfigurationSetName: "nurtlead-bulkemail-tracking",
    //   Tags: [
    //     { Name: "companyId", Value: String(companyId) },
    //     { Name: "campaignId", Value: String(campaignId) }
    //   ]
    // };

    const rawEmail = buildRawEmail({
  to: email,
  from: fromEmail,
  subject,
  html: htmlTemplate,
  text: plainText,
  companyId,
});


    try {
      // const command = new SendRawEmailCommand(params);
      const command = new SendRawEmailCommand({
  RawMessage: {
    Data: Buffer.from(rawEmail),
  },
  ConfigurationSetName: "nurtlead-bulkemail-tracking",
  Tags: [
    { Name: "companyId", Value: String(companyId) },
    { Name: "campaignId", Value: String(campaignId) },
  ],
});
      const result = await sesClient.send(command);

      console.log(`✅ Email sent successfully to ${email}`);

      // 1️⃣ UPDATE CampaignEmail status → sent
      const result2 = await prisma.campaignEmail.updateMany({
        where: { campaignId: Number(campaignId), email },
        data: { status: "sent" }
      });

      console.log(result2)

      return { success: true, messageId: result.MessageId };

    } catch (error) {
      console.error(`❌ Failed to send email to ${email}:`, error.message);

      // 2️⃣ Mark as failed
      await prisma.campaignEmail.updateMany({
        where: { campaignId: Number(campaignId), email },
        data: { status: "failed" }
      });

      throw error;
    }
  },
  { connection, concurrency: 10 }
);

// Worker events
worker.on('completed', (job) => {
  console.log(`🎉 Job completed: ${job.id}`);
});

worker.on('failed', (job, error) => {
  console.error(`💥 Job failed: ${job?.id}: ${error.message}`);
});
