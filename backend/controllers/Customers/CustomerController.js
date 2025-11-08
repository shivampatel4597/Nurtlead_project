
const CustomerService = require("../../services/customerService")

const CustomerController ={
      // ✅ Update Customer
  async updateCustomer(req, res) {
    try {

      
      const { id } = req.params;
      const idNumber = parseInt(id, 10)
      const updatedData = req.body;

      const result = await CustomerService.updateCustomer({ customerId:idNumber, updatedData });

      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while updating the customer",
        error: error.message,
      });
    }
  },
  //  async getAllCustomers(req, res) {
  //   try {

  //       const adminUserId = req.user.id;
  //     const result = await CustomerService.getAllCustomers();

  //     return res.status(200).json({

  //       data: result,
  //     });
  //   } catch (error) {
  //     return res.status(500).json({
  //       success: false,
  //       message: "Something went wrong while fetching customers",
  //       error: error.message,
  //     });
  //   }
  // },
   async getCompanyCustomers(req,res){
   
     try{
  const adminUserId = Number(req.user.id);
     const result = await CustomerService.getCompanyCustomers({adminUserId})
     
       return res.status(200).json({
  
        result,
      });
     } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching company customers",
        error: error.message,
      });
    }
  },

  
   async getWorkflowCustomers(req,res){

     try{
const companyId = Number(req.query.companyId)
const workflowId = Number(req.query.workflowId)

     const result = await CustomerService.getWorkflowCustomers({workflowId, companyId})

       return res.status(200).json({
  
        result,
      });
     } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong while fetching company customers",
        error: error.message,
      });
    }
  },





}
module.exports = CustomerController