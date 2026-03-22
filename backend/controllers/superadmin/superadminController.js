// controllers/leadsController.js
// const LeadService = require("../../services/leadsService");
const SuperAdmin_DashboardService = require('../../services/SuperAdminDashboardService')  
const SuperAdminController = {

   async SuperAdmin_DashboardCards(req, res) {
        const userId = Number(req.user.id);


        try {
            const result = await SuperAdmin_DashboardService.Superadmin_DashboardCards({ userId })

          
            return res.status(200).json({
                success: true,
                message: "superadmin cards data fetched ",
                result
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while fetching cards",
                error: error.message,
            });
        }


    },

      async GetAll_Companies(req, res) {
        
        const userId = Number(req.user.id);


        try {
            const result = await SuperAdmin_DashboardService.GetAll_Companies({ userId })

          
            return res.status(200).json({
                success: true,
                message: "companies data fetched ",
                result
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while fetching company data",
                error: error.message,
            });
        }


    }



   

};

module.exports = SuperAdminController;
