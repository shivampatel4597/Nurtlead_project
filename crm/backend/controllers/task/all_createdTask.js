const Task_Model = require("../../models/taskModel");
const User_Auth = require("../../models/user_Auth_Model");
const User_Details = require("../../models/user_Model");

const all_createdTask = async (req, res) => {
  const loggedInUserId = req.user.id;

  try {
    const currentUser = await User_Auth.findById(loggedInUserId);
    console.log("current user is", currentUser);

    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    let targetRoles = [];

    if (currentUser.role === "admin") {
      targetRoles = ['manager', 'employee'];
    } else if (currentUser.role === "manager") {
      targetRoles = ['employee'];
    } else {
      return res.status(200).json([]); // Employees can't assign tasks
    }

    // Step 1: Get target auth users based on role & company
    const authUsers = await User_Auth.find({
      company: currentUser.company,
      role: { $in: targetRoles }
    });

    const authIds = authUsers.map(u => u._id);
    console.log("auth ids are", authIds);

    // Step 2: Get tasks assigned to these users
    const detailedTasks = await Task_Model.find({
      assignedTo: { $in: authIds }
    }).lean(); // lean() makes it easier to work with raw objects

    console.log("detailed tasks:", detailedTasks);

    // Step 3: Extract all assignedTo IDs from all tasks
    const allAssignedIds = detailedTasks.flatMap(task => task.assignedTo);
    console.log("all assigned IDs:", allAssignedIds);

    // Step 4: Get user details for all assignedTo IDs
    const users = await User_Details.find({ userId: { $in: allAssignedIds } })
                                    .select('name userId')
                                    .lean();

    console.log("users:", users);

    // Step 5: Build a lookup map for quick name access
    const userMap = {};
    users.forEach(u => {
      userMap[u.userId.toString()] = u.name;
    });

    // Step 6: Attach names to tasks
    const tasksWithNames = detailedTasks.map(task => ({
      ...task,
      assignedToNames: task.assignedTo.map(id => userMap[id.toString()] || 'Unknown User')
    }));

    console.log("tasks with names:", tasksWithNames);
    res.status(200).json(tasksWithNames);

  } catch (err) {
    console.error("Error in all_createdTask:", err);
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = all_createdTask;
