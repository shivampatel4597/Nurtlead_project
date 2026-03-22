const ManualLeadsCategory_Service = require('../../services/manualLeadsCategory_Service')


const ManualLeadCategory_Controller = {

  // ✅ add lead columns
  async AddManual_LeadColumns(req, res) {
    try {
      const UserId = req.user.id;


      const {manualLeadCategoryId, columnDetails } = req.body
    

console.log(manualLeadCategoryId,columnDetails )
      const result = await ManualLeadsCategory_Service.AddManualLeadColumns({ UserId, manualLeadCategoryId: Number(manualLeadCategoryId), columnDetails });

      return res.status(201).json({
        success: result.success,
        message: result.message,
        columns: result.columns

      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while creating the manual lead columns",
        error: error.message,
      });
    }
  },


    async createManualLead_Category(req, res) {
        try {

            const userId = parseInt(req.user.id, 10)

            const { manualCategoryName } = req.body

           


            const result = await ManualLeadsCategory_Service.createManualLeads_category(userId, manualCategoryName)
            res.status(200).json({
                success: true,
                message: "manual lead category created succesfully",
                result
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while creating manual lead category",
                error: error.message,
            });
        }
    },
 

    async fetchManualLeadCategories(req, res) {
        const userId = parseInt(req.user.id, 10)

        try {
            const result = await ManualLeadsCategory_Service.getAllManualLead_category({ userId })
       
            res.status(200).json({
                success: true,
                message: "manual lead category fetched succesfully",
                result
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while fetching user manual lead category",
                error: error.message,
            });
        }
    },


 
  
}



module.exports = ManualLeadCategory_Controller