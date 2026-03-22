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
        companyId: User.companyId, name: workflowName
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

      const workflowList = await companyRepository.companyWorkflows({ companyId: User.companyId })
      console.log("workflowlist is", workflowList)
      return workflowList

    } catch (error) {
      console.error("Error fetching workflow list:", error.message);
      throw new Error(error.message || "Failed to fetch workflow list");
    }

  },

  async createWebhookConnection({ workflowId, eventId, eventName, appId, userId }) {


    const webhookSecret = await generateWebhookSecret()
    const webhookUrl = `${process.env.BACKEND_URL}/api/workflows/webhook_url_trigger?userId=${userId}&secret=${webhookSecret}`;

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

      let update = {
        appConnectionId: createAppConnection.id 
      }
      
      const updateWorkflow = await workflowRepository.updateWorkflow({ workflowId, update })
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
    // console.log("hitting this webhook service file", webhookPayload)
    const io = getSocketIo();
    if (!io) {
      console.error("❌ Socket.io instance not available. Skipping run.");
      return;
    }

    try {
      // 1️⃣ Find trigger config
      const triggerConfig = await workflowRepository.findTriggerConfigId(webhookSecret);

      // ------------find workflow------------------
      const workflow = await workflowRepository.findWorkflowById(triggerConfig.workflowId)
       const Employees = await CompanyRepository.getCompanyEmployees(User.companyId)
     
      if (!triggerConfig) {
        throw new Error("Trigger config not found");
      }

      const fieldMappings = triggerConfig.fieldMappings?.fields;

      //  1 check mapping 
      const mappingExists = Array.isArray(fieldMappings) && fieldMappings.length > 0;

        // console.log("check mapping", mappingExists);
      // ---------------------------------------------------------
      // 2️⃣ IF MAPPING EXISTS => CREATE SUBMISSION
      // ---------------------------------------------------------
      if (mappingExists) {
        const user = await UserAuthRepository.findById(userId);

        if (!webhookPayload || typeof webhookPayload !== "object") {
          console.log("⚠️ Empty webhook payload. Skipping submission.");
          return null;
        }

        // Map only saved fields
        const filteredPayload = fieldMappings.reduce((acc, key) => {
          const lowerKey = key.toLowerCase();

          const foundKeyPayload = Object.keys(webhookPayload).find(
            (payloadKey) => payloadKey.toLowerCase() === lowerKey
          );

          if (foundKeyPayload) {
            acc[lowerKey] = webhookPayload[foundKeyPayload];
          }

          return acc;
        }, {});

        const submissionData = {
          userId: user.id,
          companyId: user.companyId,
          workflowId: triggerConfig.workflowId,
          payload: filteredPayload,
        };

        const submission = await SubmissionRepository.createSubmission({
          data: submissionData,
        });

        console.log("✅ Submission created:", submission.id);
        return submission;
      }


      // 3️⃣ NO MAPPING => SEND PAYLOAD TO FRONTEND VIA SOCKET
      // ---------------------------------------------------------
      const webhookPayloadMapping = await workflowRepository.wehookPayloadMapping({
        triggerConfigId: triggerConfig.id, 
      }); 

      io.to(String(userId)).emit("webhook-response-payload", {
        webhookPayload,
        fieldMappingsConfigId: webhookPayloadMapping.id,
      });

      // console.log("📡 Sent webhook payload for mapping via socket.");

      return {
        success: true,
        message: "Mapping required.",
        fieldMappingsConfigId: webhookPayloadMapping.id,
      };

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