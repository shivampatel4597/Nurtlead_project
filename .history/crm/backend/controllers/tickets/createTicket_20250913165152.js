const Ticket_Model = require("../../models/ticketModel");
const { v4: uuidv4 } = require("uuid"); // import uuid
const {getSocketIo} = require('../../config/socketInstance')
const User_Auth_Model = require('../../models/user_Auth_Model')
const User_Details = require('../../models/user_Model')
const Compnay_Model = require('../../models/companyModel')
const createTicket = async (req, res) => {
  try {
    const io = getSocketIo()
    // console.log(io)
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

    // find superadmin id 
  const superadmin = await User_Auth_Model.findOne({role:"superadmin"})
  
    // find userdetails who created ticket
  const userDetails = await User_Details.findOne({userId})
  
    // findCompanyname 
  // const company = await Compnay_Model.findOne({ownedBy:userDetails.userId})
  const company = await User_Auth_Model.findById(userDetails.userId)
                                  .populate("company", "companyName")

console.log(company)

io.to(superadmin._id.toString()).emit(
  "receive-ticket",
  {
    _id: newTicket._id,
    ticketNo: newTicket.ticketNo,
    title: newTicket.title,
   image: userDetails.imageKitImage,
     company:company.companyName,
       createdBy:userDetails.name,
    createdAt: new Date().toISOString()
  },
  (ack) => {

      console.log("Ticket delivered and acknowledged", ack);
    if (ack?.received) {
      console.log("✅ Notification delivered to superadmin:", superadmin._id);
    } else {
      console.log("❌ Notification not acknowledged");
    }
  }
);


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
