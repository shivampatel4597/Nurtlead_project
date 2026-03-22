const express = require('express')
const router = express.Router()
const autheMiddlware = require("../../middlewares/autheMiddlware")
const workflowController = require('../../controllers/workflows/workflowController')
router.post('/create_workflow', autheMiddlware, workflowController.createWorkflow)
router.post('/trigger_workflow_event', autheMiddlware, workflowController.TriggerConfigEvent)
router.post('/webhook_url_trigger',
    workflowController.webhookResponse
);



router.get('/user_workflows', autheMiddlware, workflowController.fetchWorkflows)
router.patch('/:fieldMappingsConfigId', autheMiddlware, workflowController.updateMappedFields)

module.exports = router

