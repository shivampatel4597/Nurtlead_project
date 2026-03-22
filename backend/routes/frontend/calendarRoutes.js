const express = require('express')
const router = express.Router()



const CalenderController = require('../../controllers/calendar/CalenderController')


router.post('/createCalenderEvent', CalenderController.CreateCalender_Event)
router.get("/get_calendarevents", CalenderController.getCalenderEvents)
router.delete("/delete_calendarevents/:id", CalenderController.DeleteCalender_Event)
router.put("/:id", CalenderController.UpdateCalender_Event)
module.exports = router