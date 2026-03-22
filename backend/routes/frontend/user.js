const express = require('express')
const router = express.Router()
const getUsers = require('../../controllers/Users/getUsers')
const updateUser = require('../../controllers/Users/update_user')
const deleteUser = require('../../controllers/Users/delete_user')

const UserController = require("../../controllers/Users/UserController")
const uploadImage = require("../../middlewares/uploadProfileImage")


router.post('/create_employee', UserController.RegisterEmployee)
router.get('/',UserController.getAllUserEmployee )
router.put('/update_profile',uploadImage.single("profileImage") , UserController.updateUserProfile)
router.put('/:id',uploadImage.single("profileImage") ,UserController.Adminupdate_UserProfile)
// router.delete('/:id',deleteUser)

module.exports = router