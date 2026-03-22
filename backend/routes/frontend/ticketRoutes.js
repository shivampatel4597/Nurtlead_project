const express = require('express')
const router = express.Router()
const TicketController = require("../../controllers/tickets/TicketController")




// creation of ticket
router.post("/create_tickets", TicketController.TicketCreation)
router.get("/", TicketController.FetchTickets)
router.get("/unread", TicketController.FetchUnreadTickets)
router.put("/:ticketId", TicketController.UpdateTicket)
// chats over ticket
router.get("/:ticketId", TicketController.Fetch_Ticket_Chats)


module.exports = router   

