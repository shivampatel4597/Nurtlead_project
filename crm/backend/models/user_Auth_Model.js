const mongoose = require('mongoose')



const user_auth_Schema = new mongoose.Schema({
    userName:{type:String, required:true},
    password:{type:String, required:true},
    role: {
        type: String, required:true, enum:["superadmin", "admin","manager","hr", "user"]
    },
    email:{type:String, required:true}
},{
    timestamps: true,
})

module.exports = mongoose.model("User_Auth", user_auth_Schema)