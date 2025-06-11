const mongoose = require('mongoose')


const leadSchema = new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    phone :{type:String, required:true, unique:true},
    status:{type:String, enum:['Active', "Inactive", "Pending", "Converted"], default:"Pending"},
    category:{type:String, enum:["Form 1", "Form 2", "Form 3"], default:"Form 3"},
    priority:{type:String, enum:["High", "Medium", "Low"], default:"Medium"},
    note:{type:String, default:"Add note here"}
}, {timestamps:true})

module.exports = mongoose.model('leads', leadSchema) 