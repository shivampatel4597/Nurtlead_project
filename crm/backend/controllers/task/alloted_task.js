

const Task = require("../../models/taskModel"); // Adjust path as needed

const getAllotedTasks = async (req, res) => {
    console.log("reachedl allote task")
  try {
    const userId = req.user.id; // ✅ Logged-in user's ID (from auth middleware)

    // Find tasks where `assignedTo` includes the user
    const tasks = await Task.find({ assignedTo: {$in : [userId]} });
   console.log(tasks)
    return res.status(200).json(tasks);
  } catch (error) {
    console.error("Error fetching allotted tasks:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = getAllotedTasks;
