const express = require('express')
const router = express.Router()
const {register, login} = require("../../controllers/authentication/authController")

router.post("/user_register", register)
router.post("/user_login", login)


module.exports = router