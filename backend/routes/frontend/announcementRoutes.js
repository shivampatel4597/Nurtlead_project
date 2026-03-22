const express = require('express')
const router = express.Router()
const fetch_announcements = require("../../controllers/announcement/Fetch_Announce")
const create_announcements = require("../../controllers/announcement/Create_Announce")
const delete_announcement  = require("../../controllers/announcement/delete_Announce")
router.post('/create_announcement',create_announcements)
router.get('/get_announcement', fetch_announcements)
router.delete('/:id', delete_announcement )

module.exports = router