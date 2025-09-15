const Ticket_Model = require("../../models/ticketModel");
const { v4: uuidv4 } = require("uuid"); // import uuid
const {getSocketIo} = require('../../config/socketInstance')
const User_Auth_Model = require('../../models/user_Auth_Model')
const createTicket = async (req, res) => {
  try {
    const io = getSocketIo()
    const userId = req.user.id;
    const { title, type, message } = req.body;

    if (!title || !type || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const ticketNo = `TICKET-${uuidv4().slice(0, 8).toUpperCase()}`;

    const newTicket = await Ticket_Model.create({
      raisedBy: userId,
      title,
      type,
      message,
      ticketNo,
       lastActivity:Date.now()
    });

    const superadmin = await User_Auth_Model.find({role:"superadmin"})
  //      io.to(superadmin._id).emit("receive-notification", {
  //       _id:task._id,
  //    createdByName:    assignedBy_UserDetailsId.name,
  //    createdByRole:assignedBy_UserDetailsId.role,
  //   title,
  //   createdAt: new Date().toISOString()
  
  // });

    res.status(201).json({
      message: "Ticket created successfully",
      newTicket,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating ticket" });
  }
};

module.exports = createTicket;
