const express = require('express')
const router = express.Router()
const EmailController = require("../../controllers/Emails/EmailController")



router.post("/send_bulk_emails", EmailController.handleSendEmail)
router.post("/create_campaign", EmailController.createCampaign)
router.get("/user_campaigns", EmailController.fetchCampaigns)


module.exports = router