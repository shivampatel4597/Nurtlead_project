const express = require('express')
const router = express.Router();
const superadminController = require('../../controllers/superadmin/superadminController')








router.get('/all_companies', superadminController.GetAll_Companies)
router.get('/cards', superadminController.SuperAdmin_DashboardCards)




module.exports = router



