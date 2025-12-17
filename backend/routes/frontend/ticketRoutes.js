const express = require('express')
const router = express.Router()
const TicketController = require("../../controllers/tickets/TicketController")
const getTickets = require("../../controllers/tickets/getTicket")
const getTicketChat = require("../../controllers/tickets/getTicketChat")
const updateTicket = require('../../controllers/tickets/updateTicket')
const superadminAll_tickets  = require('../../controllers/tickets/superadminAll_tickets')

router.get("/superadmin/All_tickets", superadminAll_tickets)
// creation of ticket
router.post("/create_tickets", TicketController.TicketCreation)
router.get("/", TicketController.FetchTickets)
router.put("/:ticketId", TicketController.UpdateTicket)
// chats over ticket
router.get("/:ticketId", TicketController.Fetch_Ticket_Chats)


module.exports = router   

