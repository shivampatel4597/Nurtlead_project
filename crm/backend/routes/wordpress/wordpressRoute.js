const express = require('express')

const router = express.Router()
const addClient = require("../../controllers/wordpress/wordpressController")

router.post('/',addClient)

module.exports = router