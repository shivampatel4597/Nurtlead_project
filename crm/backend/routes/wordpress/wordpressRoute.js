const express = require('express')

const router = express.Router()
const addClient = require("../../controllers/wordpress/wordpressController")

router.post('/clients',addClient)

module.exports = router