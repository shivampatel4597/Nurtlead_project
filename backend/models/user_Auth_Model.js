const mongoose = require('mongoose')



const user_auth_Schema = new mongoose.Schema({
    userName:{type:String,  trim:true},
    password:{type:String, required:true},
    refreshToken:{type:String},
      company: {type:mongoose.Schema.Types.ObjectId, ref: "companies", required:function(){
        return this.role !== 'superadmin'
      } },
    role: {
        type: String, required:true, enum:["superadmin", "admin","manager", "employee"]
    },
    email:{type:String, required:true, trim:true},
    googleId:{type:String}
},{
    timestamps: true,
})

module.exports = mongoose.model("User_Auth", user_auth_Schema)