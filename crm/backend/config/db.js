const mongoose = require('mongoose')

const connectDb = async () => {
    try {
      console.log(process.env.MONGO_URI)
      await mongoose.connect(process.env.MONGO_URI)

        console.log('MongoDB connected');
    } catch (err) {
     console.log(`Error is : ${err}`)
    }
}


module.exports = connectDb
