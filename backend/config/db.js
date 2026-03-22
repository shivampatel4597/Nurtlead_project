const { PrismaClient } = require('@prisma/client');

// instantiate the client globally
const prisma = new PrismaClient()


async function connectToDatabase() {
  try {
    await prisma.$connect()
    console.log('✅ Successfully connected to MySQL database!', process.env.DATABASE_URL);
  } catch (err) {
    console.log(err)
    console.error('❌ Database connection failed. Check DATABASE_URL and Hostinger firewall/credentials.');
    process.exit(1)
  }
}

module.exports = { connectToDatabase }