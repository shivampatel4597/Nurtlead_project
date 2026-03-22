const Todo_Model = require("../../models/TodoModel")



const createTodo  = async(req,res)=>{
    try{
const {text,  categoryId, completed, important} = req.body

const Todo = await Todo_Model.create({text})
    }
    catch(err){
        console.log("Todo error", err)
        return res.status(500).json({message:"Internal serer error"})
    }
}

module.exports = createTodo