const Ticket_Model = require("../../models/ticketModel");

const updateTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { update } = req.body; // e.g., "resolved"
// console.log("in update ticket", update)
    const updatedTicket = await Ticket_Model.findByIdAndUpdate(
      ticketId,
      { status: update },
      { new: true }
    );
// console.log(updatedTicket)
    res.status(200).json({message:"Ticket updated", updatedTicket});
  } catch (err) {
    res.status(500).json({ error: "Failed to update ticket" });
  }
};

module.exports = updateTicket;
