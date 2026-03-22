const express = require('express')
const router = express.Router()

const autheMiddlware = require("../../middlewares/autheMiddlware")


const AuthenticationController = require('../../controllers/authentication/authController')

// router.post("/user_register", register)
router.post("/user_login", AuthenticationController.loginUser)
router.post('/refresh', AuthenticationController.getNewAccessToken)
router.get('/me', autheMiddlware, AuthenticationController.refreshPageAuthMe)
router.post('/logout', autheMiddlware, AuthenticationController.logoutUser)   
router.post('/forgot_password',  AuthenticationController.ForgotPassword)
router.put('/reset_password',AuthenticationController.ResetPassword)

module.exports = router