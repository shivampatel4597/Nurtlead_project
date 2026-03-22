const { task } = require("../config/prisma");
const TaskRepository = require("../repositories/taskRepository")
const UserAuthRepository = require('../repositories/userAuthRepository');
const TaskService = {
    async createTask({ taskDetails }) {
        try {
     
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

    async DeleteTask({ taskId }) {
        try {

            const taskExit = await TaskRepository.FindTaskById({ taskId })

            if (!taskExit) {
                const error = new Error("Task not found");
                error.statusCode = 404;
                throw error;
            }

            const deletedTask = await TaskRepository.DeleteTask({ taskId })
            if (!deletedTask) throw new Error("failed to delete task")

            return deletedTask

        }
        catch (error) {
            throw new Error(error.message || "failed to delete task")
        }

    },
    async EditTask({ taskId, updatedTask }) {
        try {
            const taskExit = await TaskRepository.FindTaskById({ taskId });

            if (!taskExit) {
                const error = new Error("Task not found");
                error.statusCode = 404;
                throw error;
            }

            // 🔑 Convert assignedTo array → Prisma relation format
            const prismaPayload = {
                ...updatedTask,
                ...(updatedTask.assignedTo && {
                    assignedTo: {
                        set: updatedTask.assignedTo.map(id => ({ id })),
                    },
                }),
            };

            const updateTask = await TaskRepository.UpdateTask({
                taskId,
                updatedTask: prismaPayload,
            });

            if (!updateTask) throw new Error("failed to update task");

            return updateTask;
        } catch (error) {
            console.log(error);
            throw new Error(error.message || "failed to update task");
        }
    }

    ,
    async UserCreatedTask(userId) {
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
    async UserAssignedTask(userId) {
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
    async UserAllottedTask(userId) {

        try {
            const User = await UserAuthRepository.findById(userId)

            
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

        switch (user.role) {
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