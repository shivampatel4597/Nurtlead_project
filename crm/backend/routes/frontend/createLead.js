const express = require('express')

const router = express.Router()
const createClient = require('../../controllers/Leads/createLead')

router.post('/',createClient )

module.exports = router