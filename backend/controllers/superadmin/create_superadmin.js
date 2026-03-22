const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcrypt')
require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` })
const prisma = new PrismaClient();


const createSuperAdmin = async () => {
  try {
    // check superadmin presence
    const existingUser = await prisma.userAuth.findFirst({
      where: { role: process.env.ROLE }
    });

    if (existingUser) {
      console.log("superadmin already exist")
    }

    // password hash 
    const hashedPassword = await bcrypt.hash(process.env.SUPERADMIN_PASS, 10)

    // Create auth entry
    const superadminAuth = await prisma.userAuth.create({
      data: {
        userName: process.env.SUPERADMIN_USER_NAME,
        email: process.env.SUPERADMIN_EMAIL,
        password: hashedPassword,
        role: process.env.ROLE
      }
    });

    console.log("superadmin auth created")

    // create super admin details
 await prisma.userDetails.create({
      data: {
        userId: superadminAuth.id,
        name: process.env.SUPERADMIN_NAME,
        email: process.env.SUPERADMIN_EMAIL,
        role: process.env.ROLE,
        gender: "MALE",
        phone: process.env.SUPERADMIN_PHONE,
        status: "ACTIVE", 
        address: process.env.SUPERADMIN_ADDRESS
      }
    });
    console.log("superadmin details saved successfully");
   
  }
  catch (err) {
    console.error("❌ Error creating superadmin:", err);
  } finally {
    await prisma.$disconnect();
  }
}

createSuperAdmin()