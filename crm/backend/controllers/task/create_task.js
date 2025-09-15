const Task = require('../../models/taskModel')
const User_Details = require("../../models/user_Model")
const {getSocketIo} = require('../../config/socketInstance')

const createTask = async(req, res)=>{

    const io = getSocketIo()
    try{
        console.log("create task",req.body)
        const {title, description, assignedTo, startDate, dueDate, status,category,priority } = req.body
        const userId = req.user.id

   const  assignedBy_UserDetailsId = await User_Details.findOne({userId})
 

  const task = new Task({userId,title, description, assignedBy:assignedBy_UserDetailsId.userId, assignedTo, startDate, dueDate, status,category,priority , isRead:false})
   await task.save()


assignedTo.forEach((userId)=>{
    console.log("running fine")
      io.to(userId).emit("receive-notification", {
        _id:task._id,
     createdByName:    assignedBy_UserDetailsId.name,
     createdByRole:assignedBy_UserDetailsId.role,
     image:assignedBy_UserDetailsId.imageKitImage,
    title,
    createdAt: new Date().toISOString()
  
  });
})



      res.status(201).json({ message: "Task created successfully", task });
    }
    catch(err){
    console.log(err)
     res.status(500).json({ message: "Error creating task", error: err.message });
    }
    
}

module.exports  = createTask