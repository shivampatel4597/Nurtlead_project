const express = require('express')
const router = express.Router()
const getUsers = require('../../controllers/Users/getUsers')
const updateUser = require('../../controllers/Users/update_user')
const deleteUser = require('../../controllers/Users/delete_user')

const UserController = require("../../controllers/Users/UserController")
const uploadImage = require("../../middlewares/uploadProfileImage")
const updateProfile = require("../../controllers/Users/updateProfile")

router.post('/create_employee', UserController.RegisterEmployee)
router.get('/',UserController.getAllUserEmployee )
// router.put('/update_profile',uploadImage.single("profileImage") , updateProfile)
// router.put('/:id',updateUser)
// router.delete('/:id',deleteUser)

module.exports = router