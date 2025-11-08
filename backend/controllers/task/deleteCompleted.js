const Task_Model = require("../../models/taskModel");

const deleteCompleted_Task = async (req, res) => {
  try {
    console.log("reached deleted com");
    const { ids } = req.body;
    console.log("inside this", ids);

    if (!Array.isArray(ids)) {
      return res.status(400).json({ message: "IDs must be an array" });
    }

    const result = await Task_Model.deleteMany({ _id: { $in: ids } });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "No tasks found to delete", deletedTasks: [] });
    }

    // return the IDs so frontend can update state
    res.json({ message: "Tasks deleted successfully", deletedTasks: ids });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = deleteCompleted_Task;
