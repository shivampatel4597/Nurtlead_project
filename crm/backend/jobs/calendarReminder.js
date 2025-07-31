const cron = require('node-cron');
const { getSocketIo } = require('../config/socketInstance');
const CalendarEvent = require("../models/calendar");

cron.schedule("* * * * *", async () => {
  try {
    const io = getSocketIo();
    const now = new Date();
    const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);
    oneHourLater.setSeconds(0);
    oneHourLater.setMilliseconds(0);

    const lowerBound = new Date(oneHourLater.getTime() - 30 * 1000);
    const upperBound = new Date(oneHourLater.getTime() + 30 * 1000);

    const calendarEves = await CalendarEvent.find({
      start: { $gte: lowerBound, $lte: upperBound },
      notified: false,
    });

    for (const event of calendarEves) {
      io.to(event.userId.toString()).emit("calendarNotification", {
        title: event.title,
        start: event.start,
        end: event.end,
      });

      event.notified = true;
      await event.save(); // ✅ properly await inside for...of loop
    }

  } catch (err) {
    console.error("❌ Cron job error:", err);
  }
});
