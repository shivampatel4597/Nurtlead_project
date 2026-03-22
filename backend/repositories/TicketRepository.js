const e = require("cors");
const prisma = require("../config/prisma")


const TicketRepository = {
  async CreateTicket(ticketData) {
    return prisma.queryTicket.create({
      data: ticketData,
      include: {
        user: {
          select: {
            email: true,
            details: {
              select: {
                name: true,
                imageKitImage: true,
              },
            },
          },
        },
        company: {
          select: {
            companyName: true,
          },
        },
      },
    });
  },


  async FindTicketChat(ticketId) {
    return prisma.queryTicketChat.findMany({
      where: { ticketId },
      include: {
        sender: {
          select: {
            email: true,
            details: {
              select: {
                name: true,
                imageKitImage: true
              }
            }
          }
        }
      }
    })
  },


  async Save_TicketChat({ ticketId, senderId, message }) {
    return prisma.queryTicketChat.create({
      data: {
        ticketId: Number(ticketId),
        senderId: Number(senderId),
        message,
      },
      include: {
        sender: {
          select: {
            email: true,
            details: {
              select: {
                name: true,
                imageKitImage: true
              }
            }
          }
        }
      }
    });
  },

  async fetchingTickets({ userId, companyId, isRead } = {}) {
    if (userId && companyId) {
      return prisma.queryTicket.findMany({
        where: { userId, companyId }
      })
    } else if (typeof isRead === "boolean") {
return prisma.queryTicket.findMany({
  where: { isRead },
  include: {
    user: {
      select: {
        id: true,            // ✅ user id
        details: {
          select: {
            imageKitImage: true,
          },
        },
      },
    },
    company: {
      select: {
        companyName: true,
      },
    },
  },
});

    }
    return prisma.queryTicket.findMany()
  },

  async UpdateTicket({ ticketId, update }) {
    return prisma.queryTicket.update({
      where: { id: ticketId },
      data: update
    })
  },


}

module.exports = TicketRepository