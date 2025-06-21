const express = require('express')
const router = express.Router()
const get_customer = require("../../controllers/Customers/getCustomer")
const update_customer = require("../../controllers/Customers/updateCustomer")


router.get('/', get_customer)
router.put('/:id', update_customer)

module.exports = router
