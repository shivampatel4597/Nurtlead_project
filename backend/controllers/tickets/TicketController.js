const TicketService = require("../../services/ticketServices")


const TickController = {

    async TicketCreation(req, res) {
        const userId = Number(req.user.id);

        const payload = req.body
        try {
            const result = await TicketService.CreateTicket(payload, userId)
            return res.status(200).json({
                success: true,
                message: "ticket created",
                result
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while creating ticket",
                error: error.message,
            });
        }


    },

    async FetchTickets(req, res) {
        const userId = Number(req.user.id);

        try {
            const result = await TicketService.FetchTickets(userId)
            return res.status(200).json({
                success: true,
                message: "fetched tickets",
                result
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while fetching ticket",
                error: error.message,
            });
        }


    },

        async FetchUnreadTickets(req, res) {
        const userId = Number(req.user.id);

        try {
            const result = await TicketService.FetchUnreadTickets(userId)
            return res.status(200).json({
                success: true,
                message: "fetched unread tickets",
                result
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while fetching unread tickets",
                error: error.message,
            });
        }


    },
    
   async Fetch_Ticket_Chats(req, res) {
          const { ticketId } = req.params;

        try {
            const result = await TicketService.TicketChats_ById(Number(ticketId))
            return res.status(200).json({
                success: true,
                message: "fetching ticket chats",
                result
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while fetching ticket chats",
                error: error.message,
            });
        }


    },
    async UpdateTicket(req, res) {
        const userId = Number(req.user.id);
        const { ticketId } = req.params;
        const update  = req.body;

        console.log(ticketId, update)
        try {
            const result = await TicketService.TicketUpdation({userId, ticketId:Number(ticketId), update})
            return res.status(200).json({
                success: true,
                message: "Ticket updated succesfully.",
                result
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while updating ticket",
                error: error.message,
            });
        }


    }
};

module.exports = TickController;
