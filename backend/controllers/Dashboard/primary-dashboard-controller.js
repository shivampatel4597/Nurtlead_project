// controllers/leadsController.js
const PrimaryDashboardService = require('../../services/primary-dashboard-service')







const PrimaryDashboardController = {


    async PeroformanceMatrices(req, res) {

        const userId = Number(req.user.id);

        const { performance } = req.body
        try {
            const result = await PrimaryDashboardService.PerformanceMatrices({ rangeType: performance.rangeType, startDate: performance.startDate, endDate: performance.endDate, userId })


            return res.status(200).json({
                success: true,
                message: "performance chart data",
                result
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong evaluating performance",
                error: error.message,
            });
        }


    },

    // async SubmissionMatrices(req, res) {
    //     const userId = Number(req.user.id);
    //     console.log("hitting submission matrices")
    //     const { submission } = req.body

    //     try {
    //         const result = await PrimaryDashboardService.SubmissionMatrices({ rangeType: submission.rangeType, startDate: submission.startDate, endDate: submission.endDate, userId })

    //         //   console.log("submission result", result)
    //         return res.status(200).json({
    //             success: true,
    //             message: "submission chart data",
    //             result
    //         })
    //     } catch (error) {
    //         return res.status(500).json({
    //             success: false,
    //             message: "Something went wrong evaluating submission",
    //             error: error.message,
    //         });
    //     }


    // }

    // ,


    async PrimaryDashboardCards(req, res) {
        const userId = Number(req.user.id);


        try {
            const result = await PrimaryDashboardService.PrimaryDashboardCards({ userId })

          
            return res.status(200).json({
                success: true,
                message: "cards data fetched ",
                result
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while fetching cards",
                error: error.message,
            });
        }


    }
}

module.exports = PrimaryDashboardController