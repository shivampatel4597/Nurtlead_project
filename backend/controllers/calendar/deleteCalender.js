const Calender_Events = require("../../models/calendar")


const deleteCalenderEvent = async(req,res)=>{
     console.log("jere ")
    const id = req.params.id
 
     try {
            const deletedEvent = await Calender_Events.findByIdAndDelete(id)
            if (!deletedEvent) return res.status(404).json({ message: "Event not found" })
           return res.json({ message: 'event deleted successfully', id });
    
        } catch (err) {
           return res.status(500).json({ message: 'Server error' });
        }
    
}

module.exports = deleteCalenderEvent