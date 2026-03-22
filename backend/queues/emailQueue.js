const { Queue } = require("bullmq");
const IORedis = require("ioredis");


// for running backend with docker-compose
// const connection = new IORedis({
//   host: process.env.REDIS_HOST ,
//   port: process.env.REDIS_PORT ,
//   password: process.env.REDIS_PASSWORD ,
// });

// for running backend locally without docker
const connection = new IORedis({
  host: "127.0.0.1",
  port: 6379,
  password: "YourS3cureP@ssw0rd",
});



// Queue for sending emails
const emailQueue = new Queue("emailQueue", { connection });

// Queue for SES event logging
const emailEventQueue = new Queue("emailEventQueue", { connection });

module.exports = {
  emailQueue,
  emailEventQueue,
};
