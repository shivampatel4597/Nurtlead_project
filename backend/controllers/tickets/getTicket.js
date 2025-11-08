const Ticket_Model = require("../../models/ticketModel");
const User_Details = require("../../models/user_Model");

const getTickets = async (req, res) => {
  try {
    const userId = req.user.id;

    const currentUser = await User_Details.findOne({userId });

    if (currentUser.role === "admin" || currentUser.role === "manager" ) {
      // Get only tickets raised by the admin
      const tickets = await Ticket_Model.find({ raisedBy: userId }).select('title message type status ticketNo createdAt');
      res.status(200).json(tickets);
    }

    else if (currentUser.role === "superadmin") {
      // Get all tickets
      const tickets = await Ticket_Model.find().select('title message type status raisedBy ticketNo createdAt');

      // For each ticket, find the user who raised it
      const Ticket_info = await Promise.all(
        tickets.map(async (ticket) => {
          const userDetails = await User_Details.findOne({ userId: ticket.raisedBy }).select('name email phone imageKitImage');
          return {
            ...ticket.toObject(),
            userInfo_Details: userDetails ? userDetails.toObject() : null
          };
        })
      );

      res.status(200).json(Ticket_info);
    }

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = getTickets;
