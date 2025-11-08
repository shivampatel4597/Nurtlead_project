const express = require('express')
const router = express.Router()
const workflowController = require('../../controllers/workflows/workflowController')
router.post('/create_workflow', workflowController.createWorkflow)
router.post('/trigger_workflow_event', workflowController.TriggerConfigEvent)
router.post('/webhook_url_trigger/:webhookSecret', workflowController.webhookResponse)
router.get('/user_workflows', workflowController.fetchWorkflows)
router.patch('/:fieldMappingsConfigId', workflowController.updateMappedFields)

module.exports = router

