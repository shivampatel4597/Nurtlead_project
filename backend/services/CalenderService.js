
const CalenderRepository = require('../repositories/calenderRepository');
const UserAuthRepository = require('../repositories/userAuthRepository');
const CalenderService = {
    async createCalender_eve({ eventData }) {
        try {

            console.log("event data", eventData)
            const User = await UserAuthRepository.findById(eventData.userId);
            if (!User) {
                throw new Error("user not found");
            }
            const Created_Event = await CalenderRepository.CreateCalender_event({ eventData })
            if (!Created_Event) throw new Error("failed to create calender event")

            return {
                Created_Event
            }
        }
        catch (error) {
            throw new Error(error.message || "failed to create calender event")
        }

    },


    async updateCalender_eve({ calenderId, updatedData, userId }) {
        try {
            const User = await UserAuthRepository.findById(userId)
              if (!User) {
                throw new Error("user not found");
            }
         const updateEve = await CalenderRepository.updateCalender_event({calenderId, updatedData})
         console.log(updateEve)

         return updateEve
        }
        catch (error) {
            throw new Error(error.message || "failed to update calender event")
        }
    },

    async allCalender_eve(userId) {
        try {
            const user = await UserAuthRepository.findById(userId);

            if (!user) throw new Error("User not found");
             const CalenderEvents =  await CalenderRepository.FetchCalender_event(userId) 

             return CalenderEvents
        }catch(error){
  throw new Error(error.message || "failed to fetch calender event")
        }

 

        
    }



}

module.exports = CalenderService