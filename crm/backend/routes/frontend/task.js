const express = require('express')
const router = express.Router()
const createTask = require('../../controllers/task/create_task')

router.post('/create_task', createTask)

module.exports = router