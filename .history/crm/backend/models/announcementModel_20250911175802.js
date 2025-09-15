// models/Announcement.js
const mongoose = require('mongoose')

const announcementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["updates", "offer/discount", "referral", "downtime", "greetings"],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    referrer: {
      type: mongoose.Schema.Types.ObjectId, // or String if you store names
      ref: "User_Auth",
      required: true,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Announcement", announcementSchema);
