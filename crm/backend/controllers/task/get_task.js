const Task = require('../../models/taskModel')

const get_task = async(req, res)=>{
    try{
      const userId = req.user.id
    const task = await Task.find({userId})

res.status(200).json(task)
    }catch(err){
      res.status(500).json({error:"Server error "})
    }


}


module.exports = get_task