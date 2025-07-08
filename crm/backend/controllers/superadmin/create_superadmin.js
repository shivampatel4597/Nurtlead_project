const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

require('dotenv').config()


const userAuth = require('../../models/user_Auth_Model')
const user = require('../../models/user_Model')

const createSuperAdmin = async()=>{
    try{
    await mongoose.connect(process.env.MONGO_URI)
    console.log("superadmin mongodb connected")
    // check superadmin presence
    const existingUser = await userAuth.findOne({role:process.env.ROLE})
    if(existingUser){
        console.log("superadmin already exist")
        return
    }

    // password hash 
    const hashedPassword = await bcrypt.hash(process.env.SUPERADMIN_PASS, 10)
    console.log("reached here")
    const superadminAuth = new userAuth({
        userName : process.env.SUPERADMIN_USER_NAME,
        email :process.env.SUPERADMIN_EMAIL,
        password: hashedPassword,
        role:process.env.ROLE
    })

    const savedAuth = await superadminAuth.save()
console.log("saved superadmin auth")
    // create super admin details
  const superAdminDetails = new user({
  userId: savedAuth._id,
  name: process.env.SUPERADMIN_NAME,
  email: process.env.SUPERADMIN_EMAIL,
  role:process.env.ROLE,
  gender: 'others',
  phone: process.env.SUPERADMIN_PHONE,
  status: 'active',
  department: 'Admin',
  position: 'Super Admin',
  address: process.env.SUPERADMIN_ADDRESS
});
console.log("trying to save superadmin details")
await superAdminDetails.save();
    console.log("✅ Superadmin created successfully.");
    }
    catch(err){
     console.error("❌ Error creating superadmin:", err);
    }finally {
    await mongoose.disconnect();
  }
}

createSuperAdmin()