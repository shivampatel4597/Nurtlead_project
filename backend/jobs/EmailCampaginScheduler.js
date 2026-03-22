const cron = require("node-cron");
const prisma = require("../config/prisma");
const EmailServices = require("../services/emailServices");

cron.schedule("* * * * *", async () => {
  // console.log("⏰ Checking scheduled email campaigns (payload.scheduleTime)...");

  const now = new Date();

  try {
    // 1️⃣ Fetch all scheduled campaigns
    const campaigns = await prisma.emailCampaign.findMany({
      where: {
        status: "SCHEDULED"
      },
      select: {
        id: true,
        payload: true
      }
    });


    for (const campaign of campaigns) {
      const scheduleTime = campaign.payload?.scheduleTime;

      if (!scheduleTime) continue;

      const scheduledDate = new Date(scheduleTime);

      // 2️⃣ Check time match
      if (scheduledDate > now) continue;

      // 3️⃣ LOCK campaign
      const updated = await prisma.emailCampaign.updateMany({
        where: {
          id: campaign.id,
          status: "SCHEDULED"
        },
        data: {
          status: "RUNNING",
      
        }
      });


      if (updated.count === 0) continue;

      // console.log(`🚀 Running campaign ${campaign.id}`);

      try {
        // 4️⃣ Send emails
        await EmailServices.sendBulkEmails(campaign.payload);


      } catch (err) {
        console.error(`❌ Campaign failed ${campaign.id}`, err);

        await prisma.emailCampaign.update({
          where: { id: campaign.id },
          data: { status: "FAILED" }
        });
      }
    }
  } catch (err) {
    console.error("❌ Email campaign cron error:", err);
  }
});
