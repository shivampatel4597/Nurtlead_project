const prisma = require("../config/prisma")


const QueryTicketRepository = {
    async findAllTickets() {
        return prisma.queryTicket.findMany();
    }       
};

module.exports = QueryTicketRepository;