const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: "companies", required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },

  status: {
    type: String,
    enum:  ['inprogress', 'converted', 'closed']
   ,
    set: v => v.toLowerCase()
  },

   

  priority: {
    type: String,
    enum: ['high', 'medium', 'low'],
    default: 'medium',
    set: v => v.toLowerCase()
  },
 requirement: [{type:String}],
  stage: {
    type: String,
    enum: ["Meeting Scheduled", "Meeting Conducted", "Follow-up Required", "Not Assigned"],
    default: 'Not Assigned'
  },
  // tag:{type:String},
  note: { type: String, default: 'Add note here' },

  rest: { type: mongoose.Schema.Types.Mixed } 

}, { timestamps: true });

module.exports = mongoose.model('submissionWordpress', submissionSchema);