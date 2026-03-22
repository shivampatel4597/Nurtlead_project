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
    expiresAt:{
    type:Date, required:true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId, // or String if you store names
      ref: "User_Auth",
      required: true,
    }
  },
  { timestamps: true }
);

announcementSchema.index({expiresAt:1},{expireAfterSeconds:0})

module.exports =  mongoose.model("Announcement", announcementSchema);
