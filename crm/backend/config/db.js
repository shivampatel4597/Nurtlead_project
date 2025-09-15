const mongoose = require('mongoose')

const connectDb = async () => {
    try {
   const options  = {}

   if(process.env.NODE_ENV === "production"){
    options.family  = 4;
   }
      await mongoose.connect(process.env.MONGO_URI, 
       options
      )
    } catch (err) {
 console.error("❌ MongoDB connection error:", err.message, err);

    }
}


module.exports = connectDb
