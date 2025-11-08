const TaskRepository = require("../repositories/taskRepository")
const UserAuthRepository = require('../repositories/userAuthRepository');
const TaskService = {
    async createTask({ taskDetails }) {
        try {
            console.log("inside this service file task")
            const createdTask = await TaskRepository.CreateTask({ taskDetails })
            if (!createdTask) throw new Error("failed to create lead")

            return {
                createdTask
            }
        }
        catch (error) {
            throw new Error(error.message || "failed to create task")
        }

    },
async UserCreatedTask(userId){
        try {
            const User = await UserAuthRepository.findById(userId)
            const createdTask = User.createdTask
            if (!createdTask) throw new Error("no created task")

            return {
                createdTask,
            }
        }
        catch (error) {
            throw new Error(error.message || "failed to fetch created task")
        }
},
async UserAssignedTask(userId){
        try {
            const User = await UserAuthRepository.findById(userId)
            // console.log("inside user assigned", User)
            const assignedTask = User.createdTask
            if (!assignedTask) throw new Error("no assigned task")

            return {
                assignedTask
            }
        }
        catch (error) {
            throw new Error(error.message || "failed to fetch assigned task")
        }
},
async UserAllottedTask(userId){
        try {
            const User = await UserAuthRepository.findById(userId)
            // console.log("inside user allotted", User)
            const allottedTask = User.assignedTask
            if (!allottedTask) throw new Error("no allotted task")

            return {
                allottedTask
            }
        }
        catch (error) {
            throw new Error(error.message || "failed to fetch allotted task")
        }
},

async allCreatedTask(userId) {
  const user = await UserAuthRepository.findById(userId);

  if (!user) throw new Error("User not found");

  switch(user.role) {
    case "ADMIN":
      // Admin sees tasks assigned to MANAGERs and EMPLOYEEs in same company
      return await TaskRepository.findTaskByRoles(
        ["MANAGER", "EMPLOYEE"],
        user.companyId
      );

    case "MANAGER":
      // Manager sees tasks assigned to EMPLOYEEs in same company
      return await TaskRepository.findTaskByRoles(
        ["EMPLOYEE"],
        user.companyId
      );

    default:
      return [];
  }
}

}

module.exports = TaskService