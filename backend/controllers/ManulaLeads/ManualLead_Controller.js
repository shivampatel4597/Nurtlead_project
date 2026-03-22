// controllers/leadsController.js
const LeadService = require("../../services/leadsService");
const ManualLeadService = require("../../services/manualLeadsService")

const ManualLeads_Controller = {

  // ✅ add lead columns
  async AddLeadColumns(req, res) {
    try {
      const adminUserId = req.user.id;


      const { manualLeadCategoryId, columnDetails } = req.body



      const result = await ManualLeadService.AddLeadColumns({ adminUserId, manualLeadCategoryId: Number(manualLeadCategoryId), columnDetails });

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
  async CreateManualLead(req, res) {
    try {
      const UserId = req.user.id;



      const leadsDetails = req.body


      const result = await ManualLeadService.create_ManualLead({ UserId, leadsDetails });

      return res.status(201).json({
        success: true,
        message: "Manual lead registered successfully",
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
  async Export_ManualLeads(req, res) {
    try {
      const UserId = req.user.id;
      const { status, priority, startDate, endDate, selectedId:manualLeadCategoryId } = req.body


      const csv = await ManualLeadService.Export_csv({ status, priority, startDate, endDate, manualLeadCategoryId });

      res.setHeader('Content-Type', 'text/csv')
      res.setHeader('Content-Disposition', 'attachment; filename=leads.csv')
      res.send(csv)
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while exporting the manual leads",
        error: error.message,
      });
    }
  },

   // ✅ bulk csv upload leads
async bulkUpload_Csv(req, res) {
 
    try {
      const userId = Number(req.user.id);
      const manualLeadCategoryId = Number(req.body.manualLeadCategoryId)
      const assignedUserIds = JSON.parse(req.body.assignedUserIds)
      const filePath = req.file.path




      const result = await ManualLeadService.bulkUpload_ManualLead({ userId,assignedUserIds, manualLeadCategoryId, filePath });

      return res.status(201).json({
        result
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while uploading the manual leads",
        error: error.message,
      });
    }
  },

  // ✅ Update Lead
  async Update_ManualLead(req, res) {
    try {

      const { id } = req.params;
      const idNumber = parseInt(id, 10)
      const updatedData = req.body;


      const result = await ManualLeadService.UpdateManual_Lead({ manualLeadId: idNumber, updatedData });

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
  async Delete_ManualLead(req, res) {

    try {
      const { id } = req.params;
      const idInt = parseInt(id, 10)


      const result = await ManualLeadService.Delete_ManualLead({ manualLeadId: idInt });

      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while deleting the lead",
        error: error.message,
      });
    }
  },

  async Company_ManualLeads(req, res) {

    try {

      const UserId = Number(req.user.id);
      const result = await ManualLeadService.GetCompany_ManualLeads({ UserId })
      // console.log(result)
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
  async GetManualCategory_Leads(req, res) {

    try {
      const companyId = Number(req.query.companyId)
      const manualLeadCategoryId = Number(req.query.manualLeadCategoryId)

      const result = await ManualLeadService.getManualCategory_Leads({ manualLeadCategoryId, companyId })

      return res.status(200).json({

        result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching manual category leads",
        error: error.message,
      });
    }
  },

};

module.exports = ManualLeads_Controller;
