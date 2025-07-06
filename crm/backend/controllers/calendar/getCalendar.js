const getCalendar = require('../../models/calendar')


const getCalendarEvents = async(req, res)=>{
    try{
  const userId = req.user.id
    const events = await getCalendar.find({userId})
     res.status(200).json(events)
    }
    catch(err){
        res.status(500).json({error:"Server error "})
    }
  
}


module.exports = getCalendarEvents