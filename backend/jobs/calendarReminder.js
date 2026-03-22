// const cron = require('node-cron');
// const { getSocketIo } = require('../config/socketInstance');
// const CalendarEvent = require("../models/calendar");
// const mongoose = require('mongoose');

// cron.schedule("* * * * *", async () => {
//   const startTime = Date.now();
//   console.log(`[CRON-Calendar] Started at ${new Date().toISOString()}`);

//   try {
//     // ✅ Check DB connection inside cron
//     if (mongoose.connection.readyState !== 1) {
//       console.error("⚠️ [CRON-Calendar] Skipped run — DB not connected.");
//       return;
//     }

//     const io = getSocketIo();
//     if (!io) {
//       console.error("❌ [CRON-Calendar] Socket.io instance not available. Skipping run.");
//       return;
//     }

//     // Calculate 1 hour from now
//     const now = new Date();
//     const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);
//     oneHourLater.setSeconds(0);
//     oneHourLater.setMilliseconds(0);

//     // 30-second window around the exact time
//     const lowerBound = new Date(oneHourLater.getTime() - 30 * 1000);
//     const upperBound = new Date(oneHourLater.getTime() + 30 * 1000);

//     console.log(`[CRON-Calendar] Checking events between ${lowerBound.toISOString()} and ${upperBound.toISOString()}`);

//     // Fetch events
//     const calendarEvents = await CalendarEvent.find(
//       {
//         start: { $gte: lowerBound, $lte: upperBound },
//         notified: false,
//       },
//       { _id: 1, userId: 1, title: 1, start: 1, end: 1 }
//     ).lean();

//     if (!calendarEvents.length) {
//       console.log("[CRON-Calendar] No events found for this window.");
//       return;
//     }

//     console.log(`[CRON-Calendar] Found ${calendarEvents.length} event(s) to notify.`);

//     // Emit notifications
//     for (const event of calendarEvents) {
//       try {
//         io.to(event.userId.toString()).emit("calendarNotification", {
//           title: event.title,
//           start: event.start,
//           end: event.end,
//         });
//         console.log(`[CRON-Calendar] Notification sent to user ${event.userId} for event "${event.title}"`);
//       } catch (socketErr) {
//         console.error(`[CRON-Calendar] Socket emit error for user ${event.userId}:`, socketErr.message);
//       }
//     }

//     // Mark as notified
//     const eventIds = calendarEvents.map(event => event._id);
//     await CalendarEvent.updateMany(
//       { _id: { $in: eventIds } },
//       { $set: { notified: true } }
//     );

//     console.log(`[CRON-Calendar] Successfully marked ${calendarEvents.length} event(s) as notified.`);

//   } catch (err) {
//      if (err.code === 'ECONNRESET') {
//     console.warn('Network down. Will retry next cron run.');
//     return;
//   }
//   throw err;

//   } finally {
//     const duration = Date.now() - startTime;
//     console.log(`[CRON-Calendar] Finished in ${duration} ms`);
//   }
// });
