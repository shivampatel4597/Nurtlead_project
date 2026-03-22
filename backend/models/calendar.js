const mongoose = require('mongoose')


const calendarSchema = new mongoose.Schema({
    userId :{type:mongoose.Schema.Types.ObjectId, ref:"User"},
    title:{type:String, required:true, trim:true
    },
    start:{type:Date, required:true},
    end:{type:Date, required:true},
    notified:{type:Boolean, default:false},
     isRead:{type:Boolean, default:false}
},{
    timestamps:true
})

// ✅ Index for faster cron queries
calendarSchema.index({ start: 1, notified: 1 });

const CalendarEvent = mongoose.model("Calender", calendarSchema)

module.exports =  CalendarEvent