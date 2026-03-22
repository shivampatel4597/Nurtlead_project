const express = require('express')
const router = express.Router()

const CustomerController = require("../../controllers/Customers/CustomerController")


router.get('/company_customers', CustomerController.getCompanyCustomers)
router.get('/workflow_customers', CustomerController.getWorkflowCustomers);
router.post('/csv_export', CustomerController.exportCustomers)

router.put('/:id', CustomerController.updateCustomer)

module.exports = router
