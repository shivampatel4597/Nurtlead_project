const express = require('express')

const router = express.Router()
const ThirdParty_AppCreation = require('../../controllers/ThirdPartyAppIntegration/ThirdParty_App')

router.post('/create_apps',ThirdParty_AppCreation.CreateApp)
router.get('/get_apps',ThirdParty_AppCreation.getApps)


module.exports = router