const mongoose = require('mongoose')



const user_auth_Schema = new mongoose.Schema({
    userName:{type:String, required:true},
    password:{type:String, required:true},
    role: {
        type: String, required:true, enum:[ "Admin","Manager","Hr", "User"]
    }
},{
    timestamps: true,
})

module.exports = mongoose.model("User_Auth", user_auth_Schema)