const express = require('express')

const router = express.Router()
const addClient =   require('../../controllers/wordpress/clientController')

router.post('/clients',addClient)

module.exports = router