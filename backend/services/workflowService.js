const workflowRepository = require('../repositories/workflowRepository')
const generateWebhookSecret = require('../config/generateWebhookSecret')
const AppRepository = require('../repositories/AppRepository')
const SubmissionRepository = require('../repositories/SubmissionRepository')
const companyRepository = require('../repositories/companyRepository')
const UserAuthRepository = require('../repositories/userAuthRepository')
const { getSocketIo } = require('../config/socketInstance')
const workflowService = {
  async createWorkflow(userId, workflowName) {



    try {

      const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");
      const workflowDetails = {
        companyId:User.companyId, name: workflowName
      }
      console.log("reaching workflow")
      const createdWorkflow = await workflowRepository.createWorkflow(workflowDetails)
      return {
        createdWorkflow
      }
    } catch (error) {
      console.error("Error creating workflow:", error.message);
      throw new Error(error.message || "Failed to create workflow");
    }

  },


  async getAllWorkflows({ userId }) {
    try {

     
         const User = await UserAuthRepository.findById(userId);
      if (!User) throw new Error("User not found");

      const workflowList = await companyRepository.companyWorkflows({ companyId:User.companyId })
      // console.log("workflowlist is", workflowList)
      return workflowList
      
    } catch (error) {
      console.error("Error fetching workflow list:", error.message);
      throw new Error(error.message || "Failed to fetch workflow list");
    }

  },

  async createWebhookConnection({ workflowId, eventId, eventName, appId, userId }) {


    const webhookSecret = await generateWebhookSecret()
    const webhookUrl = `${process.env.VITE_FRONTEND_URL}/api/workflows/webhook_url_trigger/${webhookSecret}`
    try {
      const webHookDetails = {
        eventId, workflowId, eventName, webhookSecret, webhookUrl
      }
      const appDetails = {
        userId, appId
      }


      const createAppConnection = await AppRepository.workflowConnectToApp(appDetails)
      console.log(createAppConnection)

      const checkapp = await AppRepository.getAppById({ appId: createAppConnection.appId })

      if (!checkapp) {
        console.log("app not exist")
      } else {
        console.log(checkapp)
      }

      if (!createAppConnection) {
        throw new Error(error.message || "failed to connect");
      }

      const updateWorkflow = await workflowRepository.updateWorkflow({ workflowId, appConnectionId: createAppConnection.id })
      const webhook = await workflowRepository.createWebhookConnection(webHookDetails)

      if (!webhook) {
        throw new Error(error.message || "failed to create webhook");
      }

      return webhook

    } catch (error) {
      console.error("Error creating webhook:", error.message);
      throw new Error(error.message || "Failed to generate webhook");
    }

  },

  async webhookUrlResponse({ webhookPayload, webhookSecret, userId }) {
    const io = getSocketIo();
    if (!io) {
      console.error("❌ Socket.io instance not available. Skipping run.");
      return;
    }

    try {
      // 1️⃣ Find trigger config
      const triggerConfig = await workflowRepository.findTriggerConfigId(webhookSecret);
      console.log(triggerConfig)
      if (!triggerConfig) {
        throw new Error("Trigger config not found");
      }

      // 2️⃣ If mapping already exists → directly create submission
      if (triggerConfig.fieldMappings && triggerConfig.fieldMappings.fields) {
        const user = await UserAuthRepository.findById(userId);
        const mappedFields = triggerConfig.fieldMappings.fields;


        if (!webhookPayload || typeof webhookPayload !== "object" || Object.keys(webhookPayload).length === 0) {
          console.log("⚠️ Webhook payload empty → Not creating submission");
          return null; // ✅ or handle differently if needed
        }

        // Filter only mapped fields from payload
        const filteredPayload = mappedFields.reduce((acc, key) => {

          const lowerKey = key.toLowerCase();
          const foundKeyPayload = Object.keys(webhookPayload).find((payloadKey) => payloadKey.toLowerCase() === lowerKey)

          if (foundKeyPayload) {
            acc[lowerKey] = webhookPayload[foundKeyPayload]
          }

          // console.log(acc)
          return acc;
        }, {});

        const submissionData = {
          userId: user.id,
          companyId: user.companyId,
          workflowId: triggerConfig.workflowId,
          payload: filteredPayload,
        };

        const submission = await SubmissionRepository.createSubmission({ data: submissionData });
        //   console.log("✅ Submission created:", submission.id);
        return submission;
      }

      // 3️⃣ If mapping doesn't exist → send payload to frontend for mapping
      const webhookPayloadMapping = await workflowRepository.wehookPayloadMapping({
        triggerConfigId: triggerConfig.id,
      });

      io.to(String(userId)).emit("webhook-response-payload", {
        webhookPayload,
        fieldMappingsConfigId: webhookPayloadMapping.id,
      });

      // console.log("⚙️ Sent webhook payload for field mapping");
      return webhookPayloadMapping;
    } catch (error) {
      console.error("❌ Error in webhookUrlResponse:", error.message);
      throw new Error(error.message || "Failed to process webhook response");
    }
  }
  ,

  async saveMappedFields({ fieldMappingsConfigId, fieldDetails }) {
    try {

      const updatedMapping = await workflowRepository.updateWebhookPayloadMapping({ fieldMappingsConfigId, mappedFields: fieldDetails })

      return updatedMapping
    } catch (error) {
      throw new Error(error.message || "Failed to updated mapped field");
    }
  }
}

module.exports = workflowService