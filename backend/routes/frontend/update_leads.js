const express = require('express')
const router = express.Router()
const update_Lead = require("../../controllers/Leads/update_Leads")

router.put('/:id',update_Lead )

module.exports = router