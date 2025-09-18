const express = require('express')
const router = express.Router();
const getAll_client = require('../../controllers/Leads/getAll_Leads')
const bulkUploadLead = require('../../controllers/Leads/fileUploadLead')
const update_Lead = require("../../controllers/Leads/update_Leads")
const uploadFile = require('../../middlewares/uploadFile')
const createLead = require('../../controllers/Leads/createLead')
const deleteLead = require('../../controllers/Leads/deleteLead')
const superadminAll_leads = require('../../controllers/Leads/superadminAll_leads')
const Export_Leads= require('../../controllers/Leads/ExportLead')

router.get('/superadmin/All_leads', superadminAll_leads)
router.get('/', getAll_client)
router.post('/create_lead', createLead)
router.post('/csv_upload', uploadFile.single('file'), bulkUploadLead)
router.post('/csv_export',(req, res)=>{
    console.log(req.body)
})
router.put('/:id',update_Lead )
router.delete('/:id', deleteLead)

module.exports = router 



