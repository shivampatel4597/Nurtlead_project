const { Worker } = require('bullmq')
// const QueueScheduler = require('bullmq/dist/classes/queue-scheduler').QueueScheduler;
const IORedis = require('ioredis');
const { SESClient, SendEmailCommand } = require('@aws-sdk/client-ses');
require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` });

// ✅ Redis connection
const connection = new IORedis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
  password: process.env.REDIS_PASSWORD,
  maxRetriesPerRequest: null,
});

connection.on('connect', () => console.log('✅ Connected to Redis'));
connection.on('error', (err) => console.error('❌ Redis connection error:', err));


// ✅ QueueScheduler must be passed as an object, not directly
// new QueueScheduler('emailQueue', { connection });

// ✅ AWS SES client setup
const sesClient = new SESClient({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

// ✅ Worker setup
const worker = new Worker(
  'emailQueue',
  async (job) => {
    console.log("reaching inside job")
    const { email, subject, htmlTemplate, plainText } = job.data;

    const params = {
      Destination: { ToAddresses: [email] },
      Message: {
        Body: {
          Html: { Data: htmlTemplate },
          Text: { Data: plainText || '' },
        },
        Subject: { Data: subject },
      },
      Source: process.env.SES_VERIFIED_EMAIL,
    };

    try {
      const command = new SendEmailCommand(params); // ✅ must use `new`
      const result = await sesClient.send(command);

      // console.log(result)

      console.log(`✅ Email sent successfully to ${email}`);
      return { success: true, messageId: result.MessageId };
    } catch (error) {
      console.error(`❌ Failed to send email to ${email}:`, error.message);
      throw error; // ✅ throw correct variable     
    }
  },
  {
    connection,
    concurrency: 10,
  }
);

// ✅ Worker events
worker.on('completed', (job) => {
  console.log(`🎉 Job completed successfully: ${job}`);
});

worker.on('failed', (job, error) => {
  console.error(`💥 Job failed: ${job?.id} - ${error.message}`);
});
