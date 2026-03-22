const express = require('express')
const router = express.Router();


const uploadFile = require('../../middlewares/uploadFile')




const LeadsController = require('../../controllers/Leads/LeadController')

router.get('/company_leads', LeadsController.getCompanyLeads)
router.get('/workflow_leads', LeadsController.getWorkflowLeads);
router.post('/create_lead', LeadsController.createLead)
router.post('/add_columns', LeadsController.AddLeadColumns)

router.post('/csv_upload', uploadFile.single('file'), LeadsController.bulkUpload_Csv)
router.post('/csv_export', LeadsController.exportLeads)
router.put('/:id', LeadsController.updateLead)
router.delete('/:id', LeadsController.deleteLead)

module.exports = router



