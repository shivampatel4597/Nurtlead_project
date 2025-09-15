const express = require('express')
const router = express.Router()
const fetch_announcements = require("../../controllers/announcement/Fetch_Announce")
const create_announcements = require("../../controllers/announcement/Create_Announce")

router.post('/create_announcements',create_announcements)
// router.get('/get_announcement')

module.exports = router