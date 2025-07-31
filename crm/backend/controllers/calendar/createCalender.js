const Create_CalenderEvent = require('../../models/calendar')


const createCalendarEvent = async(req, res)=>{
    try{
        console.log("reached", req.user.id)
        console.log(req.body)
        const userId = req.user.id
        const{title, start, end} = req.body

        const event =new Create_CalenderEvent({userId, title, start,end, notified:false, isRead:false})
        console.log(event)
        const savedEvents =  await event.save()
  return res.status(200).json({ 
    savedEvents,
    message:"event created succesfully"
  })
    }
    catch(err){
        console.log(err.message)
    return  res.status(500).json({
        message:"Error creating event",
        error:err.message
      })
    }
}


module.exports = createCalendarEvent