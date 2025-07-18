const Task = require('../../models/taskModel')
const User_Details = require("../../models/user_Model")


const createTask = async(req, res)=>{
    try{
        const {title, description, assignedTo, startDate, dueDate, status,category,priority } = req.body
        const userId = req.user.id

   const  assignedBy_UserDetailsId = await User_Details.findOne({userId})
 

  const task = new Task({userId,title, description, assignedBy:assignedBy_UserDetailsId.userId, assignedTo, startDate, dueDate, status,category,priority })
   await task.save()
      res.status(201).json({ message: "Task created successfully", task });
    }
    catch(err){
    console.log(err)
     res.status(500).json({ message: "Error creating task", error: err.message });
    }
    
}

module.exports  = createTask