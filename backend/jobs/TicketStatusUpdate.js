// const cron = require('node-cron')
// const Ticket = require("../../backend/models/ticketModel")

// cron.schedule('0 * * * *', async () => {
//   console.log('Checking for inactive tickets...');

// const cutoffTime = new Date(Date.now() - 48 * 60 * 60 * 1000); // 48 hours ago

//   try {
//     const result = await Ticket.updateMany(
//       {
//         status: { $ne: 'Closed' },   // Skip tickets already closed
//         lastActivity: { $lt: cutoffTime } // Older than 48 hours
//       },
//       { $set: { status: 'Closed' } }
//     );

//     // console.log(`Auto-closed ${result.modifiedCount} inactive tickets`);
//   } catch (err) {
//     console.error('Error auto-closing tickets:', err);
//   }
// });