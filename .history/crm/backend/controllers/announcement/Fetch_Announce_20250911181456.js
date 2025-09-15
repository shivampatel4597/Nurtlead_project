const Announcement_Model = require("../../models/announcementModel");

// Fetch all announcements
const fetch_announcements = async (req, res) => {
  try {
    const announcements = await Announcement_Model.find()
      .populate("sender", "name email") // show who created it (optional)
      .sort({ createdAt: -1 }); // latest first

    return res.status(200).json({
      success: true,
      count: announcements.length,
      data: announcements,
    });
  } catch (err) {
    console.error("Error fetching announcements:", err);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching announcements",
      error: err.message,
    });
  }
};

module.exports = fetch_announcements;
