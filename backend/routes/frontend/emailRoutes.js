const express = require('express')
const router = express.Router()
const EmailController = require("../../controllers/Emails/EmailController")
const authMiddleware = require("../../middlewares/autheMiddlware")


router.post("/send_bulk_emails",authMiddleware, EmailController.handleSendCampaign_Emails)
router.post("/create_campaign",authMiddleware, EmailController.createCampaign)
router.delete('/:id',authMiddleware, EmailController.deleteCampaign)
router.post("/ses/notifications", EmailController.BulkEmails_SesNotificationsLogs)
router.put("/edit_campaign",authMiddleware, EmailController.editEmailCampaign)
router.post("/create_email_template",authMiddleware, EmailController.createEmailTemplate)
router.post("/update_email_template",authMiddleware, EmailController.updateEmailTemplate)
router.get("/user_campaigns",authMiddleware, EmailController.fetchCampaigns)
router.get("/user_templates",authMiddleware, EmailController.fetchEmailTemplates)
router.post("/send_verify_email", authMiddleware,EmailController.verifyEmail_req)
router.post("/check_verify_email_status", authMiddleware,EmailController.verifyEmail_status)
router.get("/verified_mails", authMiddleware,EmailController.fetchVerifiedMails)
router.get("/verified_domains", authMiddleware,EmailController.fetchVerifiedDomains)
router.post("/send_verify_domain", authMiddleware,EmailController.verifyDomain_req)
router.post("/check_verify_domain_status", authMiddleware,EmailController.verifyDomain_status)
router.get("/email_unsubscribe",EmailController.BulkEmails_Unsubscribe)





module.exports = router