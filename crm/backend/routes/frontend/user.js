const express = require('express')
const router = express.Router()
const getUsers = require('../../controllers/Users/getUsers')
const updateUser = require('../../controllers/Users/update_user')
const deleteUser = require('../../controllers/Users/delete_user')
const register_employee = require("../../controllers/Users/createEmployee")



router.post('/create_employee', register_employee)
router.get('/',getUsers )
router.put('/:id',updateUser)
router.delete('/:id',deleteUser)

module.exports = router