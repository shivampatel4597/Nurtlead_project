const express = require('express')
const router = express.Router();
const PrimaryDashboardController = require('../../controllers/Dashboard/primary-dashboard-controller')
const WorkflowDashboardController = require('../../controllers/Dashboard/workflow-dashboard-controller')




router.post('/primary_dashboard_performance', PrimaryDashboardController.PeroformanceMatrices)
router.post('/performance', WorkflowDashboardController.PeroformanceMatrices)
router.post('/submission', WorkflowDashboardController.SubmissionMatrices)
router.get('/primary_dashboard_cards', PrimaryDashboardController.PrimaryDashboardCards)
router.get('/cards', WorkflowDashboardController.WorkflowDashboardCards)






module.exports = router



