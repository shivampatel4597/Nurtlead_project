const express = require("express");
const router = express.Router();
const create_submission = require('../../controllers/wordpress/wordpressController')
const get_submission = require('../../controllers/wordpress/wordpress_get_sub')
// console.log("🔗 Setting up POST wordpress_submission route");


router.post("/create_submission", create_submission);
router.get("/", get_submission)
module.exports = router;
