const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },

    status: {
        type: String,
        enum: ['active', 'inactive', 'pending', 'converted'],
        default: 'pending',
        set: v => v.toLowerCase()
    },

    category: {
        type: String,
        enum: ['form1', 'form2', 'form3'],
        default: 'form3',
        set: v => v.toLowerCase()
    },

    priority: {
        type: String,
        enum: ['high', 'medium', 'low'],
        default: 'medium',
        set: v => v.toLowerCase()
    },

    note: { type: String, default: 'Add note here' }
}, { timestamps: true });

module.exports = mongoose.model('leads', leadSchema);
