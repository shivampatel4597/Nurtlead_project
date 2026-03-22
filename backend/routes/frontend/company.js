const express = require('express')
const router = express.Router()
const CompanyController = require("../../controllers/company/CompanyController")
// const getAllCompanyDetails = require("../../controllers/company/get_company_details")
const uploadImage = require('../../middlewares/uploadProfileImage')


router.post("/register_company",uploadImage.single("profileImage") ,  CompanyController.findOrCreateCompany)
router.get("/getAll_companies", CompanyController.GetAll_Companies)
module.exports = router
