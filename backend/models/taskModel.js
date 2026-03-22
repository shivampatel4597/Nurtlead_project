const mongoose = require('mongoose')


const taskSchema = new mongoose.Schema(
    
  {
    userId:{type:mongoose.Schema.Types.ObjectId, ref:"User"},
    title:{type:String, required:true},
    description:{type:String},

    assignedTo: [{type:mongoose.Schema.Types.ObjectId, ref:"User", required:true}],
    assignedBy:{type:mongoose.Schema.Types.ObjectId, ref:"User", required:true},
    status:{
        type:String, enum:["pending", "inprogress", "completed"], default:"pending"
    },
    category:{type:String},
    priority:{type:String, enum:["high", "medium", "low"]},
    startDate:{type:Date},
    dueDate:{type:Date},
    isRead:{type:Boolean, default:false}
},

{
        timestamps:true
})

module.exports = mongoose.model("Task", taskSchema)