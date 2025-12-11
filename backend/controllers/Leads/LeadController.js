// controllers/leadsController.js
const LeadService = require("../../services/leadsService");

const LeadsController = {

  // ✅ add lead columns
  async AddLeadColumns(req, res) {
    try {
      const adminUserId = req.user.id;


      const { workflowId, columnDetails } = req.body



      const result = await LeadService.AddLeadColumns({ adminUserId, workflowId: Number(workflowId), columnDetails });

      return res.status(201).json({
        success: result.success,
        message: result.message,
        columns: result.columns

      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while creating the lead",
        error: error.message,
      });
    }
  },

   

  // ✅ Create Lead
  async createLead(req, res) {
    try {
      const adminUserId = req.user.id;



      const leadsDetails = req.body


      const result = await LeadService.createLead({ adminUserId, leadsDetails });

      return res.status(201).json({
        success: true,
        message: "Lead registered successfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while creating the lead",
        error: error.message,
      });
    }
  },

  // export leads
  async exportLeads(req, res) {
    // console.log("req.body",req.body)
    try {
      const UserId = req.user.id;
      const { status, priority, startDate, endDate, selectedId:workflowId} = req.body
// console.log(workflowId)

      const csv = await LeadService.Export_csv({ status, priority, startDate, endDate, workflowId });

      res.setHeader('Content-Type', 'text/csv')
      res.setHeader('Content-Disposition', 'attachment; filename=leads.csv')
      res.send(csv)
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while exporting the lead",
        error: error.message,
      });
    }
  },

  // ✅ bulk csv upload leads
  async bulkUpload_Csv(req, res) {
    try {
      const userId = req.user.id;
      const workflowId = Number(req.body.workflowId)
      const filePath = req.file.path




      const result = await LeadService.bulkUploadLead({ userId, workflowId, filePath });

      return res.status(201).json({
        result
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while creating the lead",
        error: error.message,
      });
    }
  },

  // ✅ Update Lead
  async updateLead(req, res) {
    try {

      const { id } = req.params;
      const idNumber = parseInt(id, 10)
      const updatedData = req.body;

      const result = await LeadService.updateLead({ leadId: idNumber, updatedData });

      return res.status(200).json({
        success: true,
        message: "Lead updated successfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while updating the lead",
        error: error.message,
      });
    }
  },

  // ✅ Delete Lead
  async deleteLead(req, res) {

    try {
      const { id } = req.params;
      const idInt = parseInt(id, 10)


      const result = await LeadService.deleteLead({ leadId: idInt });

      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while deleting the lead",
        error: error.message,
      });
    }
  },

  // ✅ Get All Leads
  // async getLeads(req, res) {

  //   try {
  //     const result = await LeadService.getAllLead();

  //     return res.status(200).json({

  //       data: result,
  //     });
  //   } catch (error) {
  //     return res.status(500).json({
  //       success: false,
  //       message: "Something went wrong while fetching leads",
  //       error: error.message,
  //     });
  //   }
  // },
  async getCompanyLeads(req, res) {

    try {

      const adminUserId = req.user.id;
      const result = await LeadService.getCompanyLeads({ adminUserId })

      return res.status(200).json({

        data: result,
      });
    } catch (error) {
      console.log(error)
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching company leads",
        error: error.message,
      });
    }
  },


  // get workflow customers
  async getWorkflowLeads(req, res) {

    try {
      const companyId = Number(req.query.companyId)
      const workflowId = Number(req.query.workflowId)

      const result = await LeadService.getWorkflowLeads({ workflowId, companyId })

      return res.status(200).json({

        result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching workflow leads",
        error: error.message,
      });
    }
  },

};

module.exports = LeadsController;
