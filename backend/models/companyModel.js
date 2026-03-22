const mongoose = require('mongoose')


const companySchema = new mongoose.Schema({
  companyName:{type:String, required:true},
   ownedBy: {
    type: mongoose.Schema.Types.ObjectId, ref:'User_Auth' , required:true
   },
   plan:{
    type:String, enum:['free', 'pro', 'enterprise'], default:'free'
   },
   email:{type:String, required:true},
   plan_type:{type:String, enum:["monthly", "yearly", "quaterly"]},
   status:{type:String},
},
{timestamps:true}
)


module.exports = mongoose.model("companies", companySchema)