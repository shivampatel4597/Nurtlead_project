const SubmissionService = require('../../services/submissionService')


const SubmissionController = {


async getCompanySubmission(req,res){

     try{
    console.log("hitting this")
     const adminUserId = req.user.id;
     const result = await SubmissionService.getCompanySubmissions({adminUserId})
       return res.status(200).json({
 
        data: result,
      });
     } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching company submission",
        error: error.message,
      });
    }
  },


    // get workflow submission
    async getWorkflowSubmissions(req, res) {
  
      try {
        const companyId = Number(req.query.companyId)
        const workflowId = Number(req.query.workflowId)

        const result = await SubmissionService.getWorkflowSubmissions({ workflowId, companyId })

        return res.status(200).json({

          result,
        });
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: "Something went wrong while fetching workflow submissions",
          error: error.message,
        });
      }
    },
  
     

    // ✅ Update Submission
  async updateSubmission(req, res) {
    try {
console.log("inside update submission", req.body)
      const { id } = req.params;
      const idNumber = parseInt(id, 10)
      const updatedData = req.body;

      const result = await SubmissionService.updateSubmission({ submissionId: idNumber, updatedData });

      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while updating the submission",
        error: error.message,
      });
    }
  },

    // ✅ Delete Submission
  async deleteSubmission(req, res) {

    try {
      const { id } = req.params;
      const idInt = parseInt(id, 10)
  

      const result = await SubmissionService.deleteSubmission({ submissionId: idInt });

      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while deleting the submission",
        error: error.message,
      });
    }
  },

  // export submission

   async exportSubmissions(req, res) {
    try {
      
      const { status, priority, startDate, endDate, selectedId:workflowId } = req.body


      const csv = await SubmissionService.Export_csv({ status, priority, startDate, endDate, workflowId });

      res.setHeader('Content-Type', 'text/csv')
      res.setHeader('Content-Disposition', 'attachment; filename=leads.csv')
      res.send(csv)
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while exporting the submission",
        error: error.message,
      });
    }
  },

    
}

module.exports = SubmissionController