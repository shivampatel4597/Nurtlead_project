const express = require('express')
const router = express.Router()
const createTicket = require("../../controllers/tickets/createTicket")
const getTickets = require("../../controllers/tickets/getTicket")
const getTicketChat = require("../../controllers/tickets/getTicketChat")
const updateTicket = require('../../controllers/tickets/updateTicket')
const superadminAll_tickets  = require('../../controllers/tickets/superadminAll_tickets')

router.get("/superadmin/All_tickets", superadminAll_tickets)
// creation of ticket
router.post("/create_tickets", createTicket)
router.get("/", getTickets)
router.put("/:ticketId", updateTicket)
// chats over ticket
router.get("/:ticketId", getTicketChat)


module.exports = router   

