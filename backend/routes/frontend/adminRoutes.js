const express = require('express')
const router = express.Router();
const AdminController = require('../../controllers/Admin/adminController')






router.post('/performance', AdminController.PeroformanceMatrices)
router.post('/submission', AdminController.SubmissionMatrices)
router.get('/cards', AdminController.adminDashboardCards)




module.exports = router



