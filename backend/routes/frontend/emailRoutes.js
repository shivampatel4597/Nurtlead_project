const express = require('express')
const router = express.Router()
const handleSendEmail = require("../../controllers/Emails/SendEmail")



router.post("/individualEmail", handleSendEmail)


module.exports = router