const mongoose = require('mongoose');


const user_Schema = new mongoose.Schema({
    userId: {type:mongoose.Schema.Types.ObjectId, ref: "User_Auth", required:true },
   

    
    name:{type:String, required:true},
    email:{type:String, required:true,unique:true},
    gender:{type:String, enum:["male", "female", "others"]},
    
      role: {
        type: String, required:true, enum:["superadmin", "admin","manager","employee"]
    },
       imageKitImage:{type:String},
    // userImage:{type:String},
    fileId:{type:String},
    phone:{type:String, required:true,unique:true},

    address:{type:String, required:true},
    country:{type:String, required:true},
        state:{type:String, required:true},
            city:{type:String, required:true},
    status:{type:String, required:true},
    website:{type:String}
}, {timestamps:true})


module.exports = mongoose.model("User", user_Schema)
