const express = require("express");
const router = express.Router();
const SubmissionController = require("../../controllers/submissions/SubmissionController")
const authMiddleware = require('../../middlewares/autheMiddlware')


router.post('/csv_export', SubmissionController.exportSubmissions)
router.put("/:id",authMiddleware, SubmissionController.updateSubmission);
router.delete("/:id",authMiddleware, SubmissionController.deleteSubmission)
router.get("/company_submission",authMiddleware, SubmissionController.getCompanySubmission)
router.get('/workflow_submissions', authMiddleware, SubmissionController.getWorkflowSubmissions);
module.exports = router;
