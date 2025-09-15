const User_Details = require("../../models/user_Model");
const Task = require("../../models/taskModel");

const getAllotedTasks = async (req, res) => {
  try {
    const userId = req.user.id; // ✅ Logged-in user's ID (from auth middleware)

    // Find tasks where `assignedTo` includes the logged-in user
    const tasks = await Task.find({ assignedTo: { $in: [userId] } });

    const enrichedTasks = await Promise.all(
      tasks.map(async (task) => {
        // Match with `userId` in user details, not `_id`
        const assignedBy = await User_Details.findOne({ userId: task.assignedBy }).select("name role email");

        return {
          ...task.toObject(),
          createdById:assignedBy?._id,
          createdByName: assignedBy?.name || "Unknown",
          createdByEmail: assignedBy?.email || "Unknown",
          createdByRole: assignedBy?.role || "Unknown"
        };
      })
    );


    // const details = {}
// console.log(enrichedTasks)
    return res.status(200).json(enrichedTasks);
  } catch (error) {
    console.error("Error fetching allotted tasks:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = getAllotedTasks;
