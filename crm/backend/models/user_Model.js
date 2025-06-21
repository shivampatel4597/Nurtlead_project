const mongoose = require('mongoose');


const user_Schema = new mongoose.Schema({
    userId: {type:mongoose.Schema.Types.ObjectId, ref: "User_Auth", required:true },
    name:{type:String, required:true},
    email:{type:String, required:true,unique:true},
    gender:{type:String, enum:["male", "female", "others"]},
    phone:{type:String, required:true,unique:true},
    department:{type:String, required:true},
    position:{type:String, required:true},
    address:{type:String, required:true},
    status:{type:String, required:true}
}, {timestamps:true})


module.exports = mongoose.model("User", user_Schema)