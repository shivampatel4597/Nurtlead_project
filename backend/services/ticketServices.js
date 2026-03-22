const { v4: uuidv4 } = require("uuid");
const { getSocketIo } = require('../config/socketInstance')
const TicketRepository = require("../repositories/TicketRepository")
const UserAuthRepository = require("../repositories/userAuthRepository")


const TicketService = {
  async CreateTicket(payload, userId) {
    try {
      let User = await UserAuthRepository.findById(userId);
      let superadmin = await UserAuthRepository.findSuperadmin({role:"SUPERADMIN"})
      // console.log(superadmin)
      if (!User) {
        throw new Error("User not found")
      }
      const { subject, type, description } = payload;

      if (!subject || !type || !description) {
        return res.status(400).json({ message: "All fields are required" });
      }
      const ticketNo = `TICKET-${uuidv4().slice(0, 8).toUpperCase()}`;

      const ticketData = { userId, companyId: User.companyId, subject, description, ticketNo, type }
   
      const result = await TicketRepository.CreateTicket(ticketData)
      // console.log(result)
      const io = getSocketIo()
      
      // send ticket notify to superadmin immediate
      io.to(superadmin.id.toString()).emit(
  "receive-ticket",
  {
    id: result.id,
    ticketNo: result.ticketNo,
    subject: result.subject,
   image: result.user.details.imageKitImage,
     company:result.company.companyName,
       createdBy:result.user.details.name,
    createdAt: result.createdAt
  })


      return result
    } catch (error) {
      throw new Error(error.message || "failed to create ticket")
    }
  },

  async FetchTickets(userId) {
    try {
      const user = await UserAuthRepository.findById(userId);

      if (!user) {
        throw new Error("User not found");
      }
      if (user.role === "ADMIN" || user.role === "MANAGER") {
        const tickets = await TicketRepository.fetchingTickets({
          userId: user.id,          // SQL → Int
          companyId: user.companyId // SQL → Int
        });

        return tickets;
      } else if (user.role === "SUPERADMIN") {
        const tickets = await TicketRepository.fetchingTickets()
        return tickets;
      }

    } catch (error) {
      console.error("❌ FetchTickets error:", error.message);
      throw error; // rethrow so controller can handle response
    }
  },

    async FetchUnreadTickets(userId) {
    try {
      const user = await UserAuthRepository.findById(userId);
      if (!user) {
        throw new Error("User not found");
      }
        const tickets = await TicketRepository.fetchingTickets({isRead: false})
        // console.log("unread tickets", tickets)
        return tickets;
      

    } catch (error) {
      console.error("❌ Fetch unread Tickets error:", error.message);
      throw error; // rethrow so controller can handle response
    }
  },
  async TicketChats_ById(ticketId) {

    try {
        // console.log("hitting this chat module")
      const chats = await TicketRepository.FindTicketChat(ticketId)
      // console.log(chats)
      return chats
    } catch (error) {
      throw new Error("failed fetching ticket chats")
    }


  },

  async TicketUpdation({ userId, ticketId, update }) {

    try {
      const user = await UserAuthRepository.findById(userId);

      if (!user) {
        throw new Error("User not found");
      }
      if (!ticketId || !update) {
        throw new Error("ticketId  or update is missing")
      }


      const ticket = await TicketRepository.UpdateTicket({ ticketId, update });
          // console.log(ticket)

      return ticket;
    } catch (error) {
      console.error("❌ updating ticket error:", error.message);
      throw error;
    }
  },

  async Ticket_chats({ ticketId, senderId, message }) {
    try {
      // 1️⃣ Save chat in DB (ONLY DB logic)
      const savedChat = await TicketRepository.Save_TicketChat({
        ticketId,
        senderId,
        message,
      });

      // console.log(savedChat)
      // 2️⃣ Broadcast saved message
      const io = getSocketIo();

      io.to(String(ticketId)).emit("newMessage", {
  id: savedChat.id,
  ticketId: savedChat.ticketId,
  senderId: savedChat.senderId,
  sender: savedChat.sender,     // ✅ populated sender
  message: savedChat.message,   // ✅ string
  createdAt: savedChat.createdAt,
});


      return savedChat;
    } catch (error) {
      console.error("❌ Ticket_chats error:", error.message);
      throw error;
    }
  }


}

module.exports = TicketService