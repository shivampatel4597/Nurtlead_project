const ManualLeadsCategory_Repository = require('../repositories/ManualLeadsCategoryRepository')

const companyRepository = require('../repositories/companyRepository')
const UserAuthRepository = require('../repositories/userAuthRepository')

const ManualLeadsCategory_Service = {


 async AddManualLeadColumns({ UserId, manualLeadCategoryId, columnDetails }) {
        try {
            // 1️⃣ Validate admin user
            let User;
            try {
                User = await UserAuthRepository.findById(UserId);
                if (!User) throw new Error("user not found");
            } catch (error) {
                throw new Error("Failed to fetch user: " + error.message);
            }

            // 2️⃣ Fetch workflow
            let manual_LeadCategory;
            try {
                manual_LeadCategory = await ManualLeadsCategory_Repository.findById(manualLeadCategoryId);
                if (!manual_LeadCategory) throw new Error("manual_LeadCategory  not found");
            } catch (error) {
                throw new Error("Failed to fetch manual_LeadCategory : " + error.message);
            }


            // 3️⃣ Merge existing fields with new columns
            const existingFields = manual_LeadCategory.manualLeadsFieldMappingConfig?.fields || [];

            const updatedFields = [...existingFields, ...columnDetails];


            // 4️⃣ Update or create lead field mapping
            let columns
            try {
                if (manual_LeadCategory.manualLeadsFieldMappingConfig) {
                    columns = await ManualLeadsCategory_Repository.Update_manualLeadsFieldMap_columns({
                        manualLead_FieldMapId: manual_LeadCategory.manualLeadsFieldMappingConfig.id,
                        fields: updatedFields,
                    });
                } else {
                    columns = await ManualLeadsCategory_Repository.Create_manualLeadsFieldMap_addColumn({
                        manualLeadCategoryId,
                        fields: columnDetails,
                    });
                }
            } catch (error) {
                throw new Error("Failed to update or create lead field mapping: " + error.message);
            }

            // 5️⃣ Return success response
            return {
                success: true,
                message: "Columns added successfully",
                columns
            };

        } catch (error) {
            console.error("❌ AddLeadColumns Error:", error.message);
            throw new Error(error.message || "Failed to add columns");
        }
    }
    ,

  async createManualLeads_category(userId, manualCategoryName) {



    try {

      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");
      const manualLeadcategory_Details = {
        companyId: User.companyId, name: manualCategoryName
      }
      const manualLeadCategory = await ManualLeadsCategory_Repository.createManualLead_Category(manualLeadcategory_Details)
      return manualLeadCategory

    } catch (error) {
      console.error("Error creating manual lead category:", error.message);
      throw new Error(error.message || "Failed to create manual lead category");
    }

  },


  async getAllManualLead_category({ userId }) {
    try {


      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");

      const manualLeadCategoryList = await companyRepository.companyManualLeadCategory({ companyId: User.companyId })
      return manualLeadCategoryList

    } catch (error) {
      console.error("Error fetching manual lead category list:", error.message);
      throw new Error(error.message || "Failed to fetch manual lead category");
    }

  },

}

module.exports = ManualLeadsCategory_Service