const mongoose = require("mongoose");
const Announcement_Model = require("../../models/announcementModel");

const create_announcement = async (req, res) => {
      const userId = req.user.id
  try {
    const { title, type, description } = req.body;

    if (!title || !type || !description) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // assuming req.user._id comes from your auth middleware
    const announcement_created = await Announcement_Model.create({
      title,
      type,
      description,
      userId: req.user ? req.user._id : null, // fallback if no auth
    });

    return res.status(201).json({
      success: true,
      message: "Announcement posted successfully",
      data: announcement_created,
    });
  } catch (err) {
    console.error("Error creating announcement:", err);
    return res.status(500).json({
      success: false,
      message: "Server error while creating announcement",
      error: err.message,
    });
  }
};

module.exports = create_announcement;
