const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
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
  

    priority: {
        type: String,
        enum: ['high', 'medium', 'low'],
        default: 'medium',
        set: v => v.toLowerCase()
    },

    note: { type: String, default: 'Add note here' }
}, { timestamps: true });

module.exports = mongoose.model('submissionWordpress', submissionSchema);
