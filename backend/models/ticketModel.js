const mongoose = require('mongoose')

const ticket_schema = new mongoose.Schema({
  ticketNo: { type: String, required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, required: true },
  status:{type:String, enum:['Open', 'Closed', 'Resolved', 'In-Progress'],   default: 'Open'},
  raisedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User_Auth" },
  lastActivity:{type:Date, default:Date.now}
}, {
  timestamps: true
})
ticket_schema.index({ lastActivity: 1, status: 1 });

module.exports = mongoose.model("Ticket", ticket_schema)
