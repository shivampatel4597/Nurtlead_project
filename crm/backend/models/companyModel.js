const mongoose = require('mongoose')


const companySchema = new mongoose.Schema({
   company:{type:String, required:true},
   createdBy: {
    type: mongoose.Schema.Types.ObjectId, ref:'user_auths' , required:true
   },
   plan:{
    type:String, enum:['free', 'pro', 'enterprise'], default:'free'
   },
   status:{type:String},
},
{timestamps:true}
)


module.exports = mongoose.model("companies", companySchema)