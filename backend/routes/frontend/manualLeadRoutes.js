const express = require('express')
const router = express.Router()
const ManualLeadCategory_Controller = require('../../controllers/ManualLeadCategory/ManualLeadCategory_Controller')

router.post('/create_manual_lead_category', ManualLeadCategory_Controller.createManualLead_Category)

router.post('/add_columns', ManualLeadCategory_Controller.AddManual_LeadColumns)
router.get('/user_manual_lead_categories', ManualLeadCategory_Controller.fetchManualLeadCategories)
// router.patch('/:fieldMappingsConfigId', workflowController.updateMappedFields)

module.exports = router

