
const ManualCustomerService = require("../../services/manualCustomerService");

const ManualCustomerController = {
  // ✅ Update Customer
  async Update_ManualCustomer(req, res) {
    try {


      const { id } = req.params;
      const idNumber = parseInt(id, 10)
      const updatedData = req.body;

      const result = await ManualCustomerService.Update_Manual_Customer({ customerId: idNumber, updatedData });

      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while updating manual customer",
        error: error.message,
      });
    }
  },

  async Company_ManualCustomers(req, res) {
   
    try {
      const UserId = Number(req.user.id);
      const result = await ManualCustomerService.GetAllManual_Customers({ UserId })

      return res.status(200).json({

        result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching company manual customers",
        error: error.message,
      });
    }
  },


  async GetManual_Category_Customers(req, res) {

    try {
      const companyId = Number(req.query.companyId)
      const manualLeadCategoryId = Number(req.query.manualLeadCategoryId)
      console.log("category id", manualLeadCategoryId)
      console.log("company id", companyId)

      const result = await ManualCustomerService.GetManualCategory_Customers({ manualLeadCategoryId, companyId })

      return res.status(200).json({

        result,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching company manual customers",
        error: error.message,
      });
    }
  },

      // export customers
  async Export_ManualCustomers(req, res) {

    try {
      const UserId = req.user.id;
      const { status, priority, startDate, endDate, selectedId:manualLeadCategoryId} = req.body


      const csv = await ManualCustomerService.Export_csv({ status, priority, startDate, endDate, manualLeadCategoryId });

      res.setHeader('Content-Type', 'text/csv')
      res.setHeader('Content-Disposition', 'attachment; filename=manualcustomers.csv')
      res.send(csv)
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while exporting manual customer",
        error: error.message,
      });
    }
  },





}
module.exports = ManualCustomerController