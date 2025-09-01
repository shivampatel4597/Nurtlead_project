const express = require('express')
const router = express.Router()
const companyCreation = require("../../controllers/company/com_creation")
const getAllCompanyDetails = require("../../controllers/company/get_company_details")
const uploadImage = require('../../middlewares/uploadProfileImage')


router.post("/register_company",uploadImage.single("profileImage") ,  companyCreation)
router.get("/getAll_companies", getAllCompanyDetails)
module.exports = router
