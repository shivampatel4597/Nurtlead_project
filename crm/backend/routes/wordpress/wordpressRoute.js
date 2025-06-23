const express = require("express");
const router = express.Router();
const create_submission = require('../../controllers/wordpress/wordpressController')
const get_submission = require('../../controllers/wordpress/wordpress_get_sub')
const update_submission = require('../../controllers/wordpress/wordpress_upd_sub')
const delete_submission = require('../../controllers/wordpress/wordpress_del_sub')



router.post("/create_submission", create_submission);
router.put("/:id", update_submission);
router.delete("/:id", delete_submission)
router.get("/", get_submission)
module.exports = router;
