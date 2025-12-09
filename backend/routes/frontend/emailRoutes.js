const express = require('express')
const router = express.Router()
const EmailController = require("../../controllers/Emails/EmailController")
const authMiddleware = require("../../middlewares/autheMiddlware")


router.post("/send_bulk_emails",authMiddleware, EmailController.handleSendCampaign_Emails)
router.post("/create_campaign",authMiddleware, EmailController.createCampaign)
router.post("/ses/notifications", EmailController.BulkEmails_SesNotificationsLogs)
router.put("/edit_campaign",authMiddleware, EmailController.editEmailCampaign)
router.post("/create_email_template",authMiddleware, EmailController.createEmailTemplate)
router.post("/update_email_template",authMiddleware, EmailController.updateEmailTemplate)
router.get("/user_campaigns",authMiddleware, EmailController.fetchCampaigns)
router.get("/user_templates",authMiddleware, EmailController.fetchEmailTemplates)



module.exports = router