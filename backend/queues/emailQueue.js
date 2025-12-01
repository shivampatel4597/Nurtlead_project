const { Queue } = require("bullmq");
const IORedis = require("ioredis");

const connection = new IORedis({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
  password: process.env.REDIS_PASSWORD,
});

// Queue for sending emails
const emailQueue = new Queue("emailQueue", { connection });

// Queue for SES event logging
const emailEventQueue = new Queue("emailEventQueue", { connection });

module.exports = {
  emailQueue,
  emailEventQueue,
};
