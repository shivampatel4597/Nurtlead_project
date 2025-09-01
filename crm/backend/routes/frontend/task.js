const express = require('express')
const router = express.Router()
const createTask = require('../../controllers/task/create_task')
const getTask = require('../../controllers/task/get_task')
const alloted_task = require('../../controllers/task/alloted_task')
const update_task = require('../../controllers/task/update_task')
const delete_task = require('../../controllers/task/delete_task')
const all_task = require("../../controllers/task/all_createdTask")
const deleteCompleted_Task = require("../../controllers/task/deleteCompleted")

router.get('/alloted_task', alloted_task)
router.post('/create_task', createTask)
router.get('/get_task', getTask)
router.get('/all_task_created',all_task)
router.delete('/deleteCompleted_task', deleteCompleted_Task)
router.put('/:id', update_task)
router.delete('/:id', delete_task)

module.exports = router