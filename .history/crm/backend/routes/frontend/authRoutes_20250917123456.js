const express = require('express')
const router = express.Router()
const {register, login} = require("../../controllers/authentication/authController")
const refreshToken = require('../../controllers/authentication/refreshToken')
const pageRefresh_Auth_Me = require('../../controllers/authentication/refreshPageAuthme')
const logout = require('../../controllers/authentication/logout')
const autheMiddlware = require("../../middlewares/autheMiddlware")
const forgotPassword = require("../../controllers/authentication/forgetPassword")
const resetPassword = require("../../controllers/authentication/resetPassword")

router.post("/user_register", register)
router.post("/user_login", login)
router.post('/refresh', refreshToken)
router.get('/me',autheMiddlware,pageRefresh_Auth_Me)
router.post('/logout', logout)
router.post('/forgot_password', forgotPassword)
router.put
// router.post('/forgot_password', forgotPassword)
module.exports = router