const workflowService = require('../../services/workflowService')
const AppRepository = require('../../repositories/AppRepository')

const workflowController = {
    async createWorkflow(req, res) {
        try {

            const userId = parseInt(req.user.id, 10)

            const { workflowName } = req.body

            console.log("reaching here")
            const result = await workflowService.createWorkflow(userId, workflowName)
            res.status(200).json({
                success: true,
                message: "workflow created succesfully",
                result
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while creating workflow",
                error: error.message,
            });
        }
    },
    async TriggerConfigEvent(req, res) {
        try {

            const userId = parseInt(req.user.id, 10)

            const { event } = req.body

            console.log(event)

            let appId = parseInt(event.appId, 10)
            let workflowId = parseInt(event.workflowId, 10)



            let result = await workflowService.createWebhookConnection({ userId, workflowId, eventId: event.Id, appId, eventName: event.eventName })





            res.status(200).json({
                success: true,
                message: "webhoohurl generated succesfully",
                result
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while creating workflow",
                error: error.message,
            });
        }
    },

    async fetchWorkflows(req, res) {
        const userId = parseInt(req.user.id, 10)

        try {
            const result = await workflowService.getAllWorkflows({ userId })
            // console.log(result)
            res.status(200).json({
                success: true,
                message: "user worflows fetched succesfully",
                result
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while fetching user workflow",
                error: error.message,
            });
        }
    },


    async webhookResponse(req, res) {
        const webhookPayload = req.body

        // console.log(webhookPayload, "webhook payload")
        const userId = req.query.userId;
        const webhookSecret = req.query.secret;

        try {


            const result = await workflowService.webhookUrlResponse({ webhookPayload, webhookSecret, userId: Number(userId) })
            return res.status(200).json({
                success: true,
                message: "webhook response mapped succesfully",
                result
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while mapping webhook response",
                error: error.message,
            });
        }
    },

    async updateMappedFields(req, res) {
        const { fieldMappingsConfigId } = req.params
        let fieldMappingId = Number(fieldMappingsConfigId)
        try {
            const result = await workflowService.saveMappedFields({ fieldMappingsConfigId: fieldMappingId, fieldDetails: req.body })

            res.status(200).json({
                success: true,
                message: "field mapping updated succesfully",
                result
            })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Something went wrong while updating field mapping",
                error: error.message,
            });
        }


    }
}



module.exports = workflowController