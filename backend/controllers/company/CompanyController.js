const { registerCompany } = require("../../services/companyService");


const CompanyController = {
  async findOrCreateCompany(req, res) {
    try {
      const {
        userName,
        password,
        name,
        email,
        website,
        companyName,
        country,
        state,
        city,
        phone,
        plan,
        plan_type,
        status,
        address,
        gender
      } = req.body;

      // Prepare data for service layer
      const companyData = {
        companyName,
        email,
        plan,
        planType: plan_type,
        status,
      };

      const userData = {
        userName,
        email,
        password,
        role: "ADMIN",
        userDetails: {
          name,
          website,
          country,
          state,
          email,
          city,
          gender,
          role: "ADMIN",
          phone,
          status,
          address,
        },
      };

      const file = req.file || null; // File will be from multer (optional)

      // Call service layer
      const result = await registerCompany({
        companyData,
        userData,
        file,
      });

      return res.status(201).json({
        success: true,
        message: "Company registered successfully",
        data: result,
      });
    } catch (error) {
      console.error("Error in findOrCreateCompany:", error.message);

      return res.status(500).json({
        success: false,
        message: "Something went wrong while creating the company",
        error: error.message,
      });
    }
  }
}



module.exports = CompanyController;
