const user_Auth = require("../../models/user_Auth_Model")
const user_Details = require("../../models/user_Model")
const company_Details = require("../../models/companyModel")


const getAllCompanyDetails = async(req, res)=>{
    try{
     
     const companies = await company_Details.find().populate("ownedBy");


    if (!companies || companies.length == 0) {
      return res.status(404).json({ message: "User not found" });
    }
      
    // map details of userauth admin userdetail and company
    const result = await Promise.all(companies.map(async (company)=>{
        const adminAuth = company.ownedBy

        const adminDetails = await user_Details.findOne({userId: adminAuth?._id})
         
        return {
            company:{
                _id:company._id,
                companyName: company.companyName,
                plan: company.plan,
                plan_type:company.plan_type,
                status:company.status
            },
            adminAuth:{
                 _id: adminAuth._id,
                userName: adminAuth.userName,
                email: adminAuth.email,
                role: adminAuth.role,
            },
            adminDetails:adminDetails || null
        }

    }))
    res.status(200).json(result)
    }
    catch(err){
   res.status(500).json({ message: "Server error", error: err.message });
    }
}

module.exports = getAllCompanyDetails