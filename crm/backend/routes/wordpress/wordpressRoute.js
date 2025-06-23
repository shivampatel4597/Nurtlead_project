const express = require("express");
const router = express.Router();
const wordpressClient = require('../../controllers/wordpress/wordpressController')

// console.log("🔗 Setting up POST wordpress_submission route");

router.post("/", wordpressClient);

module.exports = router;
