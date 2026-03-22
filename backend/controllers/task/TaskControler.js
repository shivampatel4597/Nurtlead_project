const TaskService = require('../../services/taskService')


const TaskController = {

  async createTask(req, res) {

    // console.log("hitting this create rak")
    const userId = Number(req.user.id)
    const { title, description, assignedTo, startDate, dueDate, status, category, priority } = req.body
    try {


      const taskDetails = {
        title, description, assignedTo: { connect: assignedTo.map(id => ({ id: Number(id) })) }, createdBy: { connect: { id: userId } }, startDate, dueDate, status, category, priority
      }
      console.log(taskDetails)
      const result = await TaskService.createTask({ taskDetails })


      res.status(201).json({
        success: true,
        message: "Task created successfully",
        task: result
      });
    }
    catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while creating task",
        error: error.message,
      });
    }
  },

  async DeleteTask(req, res) {
    const taskId = Number(req.params.id)

    try {

      if (!taskId) {
        return res.status(400).json({
          success: false, message: "task id is required"
        })
      }

      const result = await TaskService.DeleteTask({ taskId })
      return res.status(200).json({
        success: true,
        message: "Task deleted successfully",
        result
      })

    } catch (error) {
      return res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || "Internal server error"
      });
    }
  },

  async EditTask(req, res) {
    const taskId = Number(req.params.id)
    console.log(taskId)
    const updatedTask = req.body
    try {

      if (!taskId) {
        return res.status(400).json({
          success: false, message: "task id is required"
        })
      }

      const result = await TaskService.EditTask({ taskId, updatedTask })
      return res.status(200).json({
        success: true,
        message: "Task updated successfully",
        result
      })

    } catch (error) {
      return res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || "Internal server error"
      });
    }
  },
  async getUserCreatedTask(req, res) {
    const userId = parseInt(req.user.id, 10)
    try {
      const result = await TaskService.UserCreatedTask(userId)
      res.status(200).json({
        success: true,
        message: "user created task fetched successfully",
        task: result
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching task",
        error: error.message,
      });
    }



  },

  async getUserAssignedTask(req, res) {
    const userId = parseInt(req.user.id, 10)
    try {
      const result = await TaskService.UserAssignedTask(userId)
      res.status(200).json({
        success: true,
        message: "user assigned task fetched successfully",
        task: result
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching assigned task",
        error: error.message,
      });
    }



  },
  async getUserAllottedTask(req, res) {
    const userId = parseInt(req.user.id, 10)
    try {
      const result = await TaskService.UserAllottedTask(userId)
      res.status(200).json({
        success: true,
        message: "user allotted task fetched successfully",
        task: result
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching allotted task",
        error: error.message,
      });
    }



  }

  ,
  // means admin view task manager & employee and manager view of employee
  async allCreatedTask(req, res) {
    const userId = parseInt(req.user.id, 10)
    try {
      const result = await TaskService.allCreatedTask(userId)
      res.status(200).json({
        success: true,
        message: "hirarchy wise task allocations",
        result
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching task",
        error: error.message,
      });
    }
  }


}

module.exports = TaskController