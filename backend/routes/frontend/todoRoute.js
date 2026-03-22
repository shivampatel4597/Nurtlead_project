const express = require('express')
const router = express.Router()
const createTodo = require('../../controllers/Todos/createTodo')
const createTodo_Category = require('../../controllers/Todos/createTodo_Category')
// const getTask = require('../../controllers/task/get_task')

// const update_task = require('../../controllers/task/update_task')
// const delete_task = require('../../controllers/task/delete_task')


// router.get('/alloted_task', alloted_task)
router.post('/create_todo', createTodo)
router.post('/create_todo_category', createTodo_Category)
// router.get('/get_task', getTask)
// router.get('/all_task_created',all_task)
// router.delete('/deleteCompleted_task', deleteCompleted_Task)
// router.put('/:id', update_task)
// router.delete('/:id', delete_task)

module.exports = router