const cron = require('node-cron')

const CalendarEvent = require("../models/calendar")

cron.schedule("* * * * *", async()=>{
     console.log("checking")
const now = new Date()
const oneHourLater = new Date(now.getTime() + 28* 60 * 1000)
oneHourLater.setSeconds(0)
oneHourLater.setMilliseconds(0)

const lowerBound = new Date(oneHourLater.getTime() - 30 *1000)
const upperBound = new Date(oneHourLater.getTime() + 30 *1000)

const calendarEves = await CalendarEvent.find({
    start:{$gte:lowerBound, $lte:upperBound}, notified:false
})

console.log(calendarEves)

})