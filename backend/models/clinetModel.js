const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId, ref:"User"},
    companyId :{type:mongoose.Schema.Types.ObjectId, ref: "companies", required:true},
    name: { type: String, required: true },
    email: { type: String, required: true  },
    phone: { type: String, required: true},

    status: {
        type: String,
        enum: ['active', 'inactive', 'pending', 'converted'],
        default: 'pending',
        set: v => v.toLowerCase()
    },
 requirement: [{type:String}],
  
 tag:{type:String},
    priority: {
        type: String,
        enum: ['high', 'medium', 'low'],
        default: 'medium',
        set: v => v.toLowerCase()
    },

    note: { type: String, default: 'Add note here' }
}, { timestamps: true });

module.exports = mongoose.model('leads', leadSchema);
