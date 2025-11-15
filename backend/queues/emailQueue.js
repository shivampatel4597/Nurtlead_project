const {Queue} = require('bullmq')
const IORedis = require('ioredis')


const connection  = new IORedis({
    host :process.env.REDIS_HOST,
    port : process.env.REDIS_PORT,
    password:process.env.REDIS_PASSWORD
})

const emialQueue = new Queue('emailQueue', {connection})

module.exports = emialQueue