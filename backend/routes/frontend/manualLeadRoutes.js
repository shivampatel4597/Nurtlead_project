const express = require('express')
const router = express.Router()
const ManualLeadCategory_Controller = require('../../controllers/ManualLeadCategory/ManualLeadCategory_Controller')
const ManualLeads_Controller = require('../../controllers/ManulaLeads/ManualLead_Controller')
const uploadFile = require('../../middlewares/uploadFile')
// -----------------manual lead category routes
router.post('/create_manual_lead_category', ManualLeadCategory_Controller.createManualLead_Category)
router.post('/add_columns', ManualLeadCategory_Controller.AddManual_LeadColumns)
router.get('/user_manual_lead_categories', ManualLeadCategory_Controller.fetchManualLeadCategories)
// router.patch('/:fieldMappingsConfigId', workflowController.updateMappedFields)

// ---------- manual leads route------
router.post('/create_manual_lead', ManualLeads_Controller.CreateManualLead)
router.get('/company_leads', ManualLeads_Controller.Company_ManualLeads)
router.get('/manualcategory_leads', ManualLeads_Controller.GetManualCategory_Leads)

router.post('/csv_upload', uploadFile.single('file'), ManualLeads_Controller.bulkUpload_Csv)
router.post('/csv_export', ManualLeads_Controller.Export_ManualLeads)
router.put('/:id', ManualLeads_Controller.Update_ManualLead)
router.delete('/:id', ManualLeads_Controller.Delete_ManualLead)




module.exports = router

