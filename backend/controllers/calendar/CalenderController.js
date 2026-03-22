const CalenderService = require('../../services/CalenderService')


const CalenderController = {

    // ✅ Create calender event
    async CreateCalender_Event(req, res) {
        try {


            const userId = Number(req.user.id);



            const { title, start, end } = req.body
            const eventData = {
                userId, title, start, end
            }

            const result = await CalenderService.createCalender_eve({ eventData });

            return res.status(201).json({
                success: true,
                message: "Calender Event Created",
                result,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while creating the calender event",
                error: error.message,
            });
        }
    },





    // ✅ Update Calender Event
    async UpdateCalender_Event(req, res) {
        try {
            const userId = Number(req.user.id);
            const { id } = req.params;
            const calenderId = Number(id)
            const updatedData = req.body;
         

            const result = await CalenderService.updateCalender_eve({ calenderId, updatedData, userId });

            return res.status(200).json({
                success: true,
                message: "Event updated successfully",
                result,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while updating the event",
                error: error.message,
            });
        }
    },

    // ✅ Delete Calender Event
    async DeleteCalender_Event(req, res) {
  const userId = Number(req.user.id)
        try {
            const { id } = req.params;
            const calenderId = parseInt(id, 10)

            const result = await CalenderService.deletCalender_eve({ calenderId, userId });

            return res.status(200).json({
                 success: true,
                message: "calender event deleted",
                result,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while deleting calender event",
                error: error.message,
            });
        }
    },

    // ✅ Get All Calender Events
    async getCalenderEvents(req, res) {
        const userId = Number(req.user.id)
        try {
            const result = await CalenderService.allCalender_eve(userId);

            return res.status(200).json({
                success: true,
                message: "Calender Event fetched successfully",
                result,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while fetching calender events",
                error: error.message,
            });
        }
    },


};

module.exports = CalenderController;
