const express = require('express')
const router = express.Router()

const ManualCustomerController = require("../../controllers/Customers/ManualCustomerController")


router.get('/company_customers', ManualCustomerController.Company_ManualCustomers)
router.get('/manualcategory_customers', ManualCustomerController.GetManual_Category_Customers);
router.post('/csv_export', ManualCustomerController.Export_ManualCustomers)

router.put('/:id', ManualCustomerController.Update_ManualCustomer);

module.exports = router
