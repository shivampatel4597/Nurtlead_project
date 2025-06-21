const Task = require('../../models/taskModel')

const get_task = async(req, res)=>{
    try{
    const task = await Task.find()

res.status(200).json(task)
    }catch(err){
      res.status(500).json({error:"Server error "})
    }


}


module.exports = get_task