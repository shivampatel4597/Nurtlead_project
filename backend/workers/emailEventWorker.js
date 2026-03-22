const { Worker } = require('bullmq');
const IORedis = require('ioredis');
const prisma = require('../config/prisma');



console.log('DATABASE_URL:', process.env.DATABASE_URL ? '✅ Loaded' : '❌ Missing');
console.log('DATABASE_URL:', process.env.DATABASE_URL )

// Redis connection
const connection = new IORedis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
  password: process.env.REDIS_PASSWORD,
  maxRetriesPerRequest: null,
});

// Worker for SES event logs
const worker = new Worker(
  "emailEventQueue",
  async (job) => {
    const { eventType, to, companyId, campaignId, messageId, rawEvent } = job.data;

    console.log(`📥 Processing SES Event: ${eventType} → ${to}`);

    // normalize event type
    const normalizedType = eventType.toLowerCase(); // delivered, bounce, open, click

    // extract error message (for bounce)
    let errorMessage = null;
    if (rawEvent.bounce?.bounceType) errorMessage = rawEvent.bounce.bounceType;

    // 1️⃣ Check duplicate logs
    const exists = await prisma.emailLog.findFirst({
      where: { campaignId: Number(campaignId), email: to, eventType: normalizedType },
    });

    if (exists) {
      console.log(`⛔ Duplicate skipped → ${normalizedType} for ${to}`);
      return;
    }

    // 2️⃣ Insert EmailLog entry
    await prisma.emailLog.create({
      data: {
        email: to,
        campaignId: Number(campaignId),
        eventType: normalizedType,
        messageId,
        errorMessage,
      },
    });

    console.log(`✅ Logged ${normalizedType} for ${to}`);

    // 3️⃣ Update final status ONLY for final events
    if (["delivery", "bounce"].includes(normalizedType)) {
      await prisma.campaignEmail.updateMany({
        where: { campaignId: Number(campaignId), email: to },
        data: { status: normalizedType },
      });
    }

    // 4️⃣ Count total emails for the campaign
    const totalEmails = await prisma.campaignEmail.count({
      where: { campaignId: Number(campaignId) },
    });
console.log("totalemails are", totalEmails)
    // 5️⃣ Count completed emails (delivered + bounce)
    const completedEmails = await prisma.campaignEmail.count({
      where: {
        campaignId: Number(campaignId),
        status: { in: ["delivery", "bounce"] },
      },
    });
console.log("completedemails are", completedEmails)
    // 6️⃣ Update campaign status if complete
    if (completedEmails === totalEmails) {
      await prisma.emailCampaign.update({
        where: { id: Number(campaignId) },
        data: { status: "COMPLETED" },
      });

      console.log(`🏁 Campaign ${campaignId} COMPLETED`);
    }
  },
  { connection }
);

worker.on("completed", (job) => {
  console.log(`🎉 Event Job completed: ${job.id}`);
});

worker.on("failed", (job, err) => {
  console.log(`💥 Event Job failed: ${job?.id}`, err.message);
});

module.exports = worker;
