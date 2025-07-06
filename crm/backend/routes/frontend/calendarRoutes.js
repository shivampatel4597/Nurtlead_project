const express = require('express')
const router = express.Router()

const createCalendar = require("../../controllers/calendar/createCalender")
const fetchCalendarEvents = require("../../controllers/calendar/getCalendar")
const deleteCalenderEvent = require("../../controllers/calendar/deleteCalender")

router.post('/createCalenderEvent', createCalendar)
router.get("/get_calendarevents", fetchCalendarEvents)
router.delete("/delete_calendarevents/:id", deleteCalenderEvent)

module.exports = router