const Task = require('../../models/taskModel')



const createTask = async(req, res)=>{
    try{
   const userId = req.user.id
   const {title, description, assignedTo, startDate, dueDate, status,category,priority } = req.body
   console.log("id is",req.user.id)
  const task = new Task({userId,title, description, createdBy:req.user.id, assignedTo, startDate, dueDate, status,category,priority })
   await task.save()
      res.status(201).json({ message: "Task created successfully", task });
    }
    catch(err){
    console.log(err)
     res.status(500).json({ message: "Error creating task", error: err.message });
    }
    
}

module.exports  = createTask