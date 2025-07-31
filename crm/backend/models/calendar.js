const mongoose = require('mongoose')


const calendarSchema = new mongoose.Schema({
    userId :{type:mongoose.Schema.Types.ObjectId, ref:"User"},
    title:{type:String, required:true, trim:true
    },
    start:{type:Date, required:true},
    end:{type:Date, required:true},
    notified:{type:String, required:true},
     isRead:{type:Boolean, default:false}
},{
    timestamps:true
})

const CalendarEvent = mongoose.model("Calender", calendarSchema)

module.exports =  CalendarEvent