const express = require('express')
const router = express.Router()


// const createCalendar = require("../../controllers/calendar/createCalender")
// const fetchCalendarEvents = require("../../controllers/calendar/getCalendar")
// const deleteCalenderEvent = require("../../controllers/calendar/deleteCalender")
// const updateCalendarEvent = require("../../controllers/calendar/updateCalendar")
const CalenderController = require('../../controllers/calendar/CalenderController')


router.post('/createCalenderEvent', CalenderController.CreateCalender_Event)
router.get("/get_calendarevents", CalenderController.getCalenderEvents)
// router.delete("/delete_calendarevents/:id", deleteCalenderEvent)
router.put("/:id", CalenderController.UpdateCalender_Event)
module.exports = router