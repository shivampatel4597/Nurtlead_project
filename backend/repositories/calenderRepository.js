const prisma = require("../config/prisma")


const CalenderRepository = {
    async CreateCalender_event({ eventData}) {
        return prisma.calender.create({
            data: eventData
        })
    },

       async FetchCalender_event(userId) {
        return prisma.calender.findMany({
          where:{userId}
        })
    },

     async updateCalender_event({ calenderId, updatedData }) {
        return prisma.calender.update({
            where: { id: calenderId },

            data:
                updatedData,
        })
    },


}

module.exports = CalenderRepository

