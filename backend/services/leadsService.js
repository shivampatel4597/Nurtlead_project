const LeadsRepository = require("../repositories/leadsRepository");
const UserAuthRepository = require("../repositories/userAuthRepository");
const leadsRepository = require("../repositories/leadsRepository")
const CustomerRepository = require('../repositories/customersRepository')
const CompanyRepository = require('../repositories/companyRepository')
const workflowRepository = require('../repositories/workflowRepository')
const LeadsFieldMappingRepository = require('../repositories/LeadFieldMappingRepository')

const { Parser } = require('json2csv')
const { format, startOfDay, endOfDay } = require('date-fns')
const fs = require('fs')
const csv = require('csv-parser')
const LeadsService = {

    async AddLeadColumns({ adminUserId, workflowId, columnDetails }) {
        try {
            // 1️⃣ Validate admin user
            let adminUser;
            try {
                adminUser = await UserAuthRepository.findById(adminUserId);
                if (!adminUser) throw new Error("Admin user not found");
            } catch (error) {
                throw new Error("Failed to fetch admin user: " + error.message);
            }

            // 2️⃣ Fetch workflow
            let workflow;
            try {
                workflow = await workflowRepository.findWorkflowById(workflowId);
                if (!workflow) throw new Error("Workflow not found");
            } catch (error) {
                throw new Error("Failed to fetch workflow: " + error.message);
            }


            // 3️⃣ Merge existing fields with new columns
            const existingFields = workflow.leadFieldMappingConfig?.fields || [];

            const updatedFields = [...existingFields, ...columnDetails];


            // 4️⃣ Update or create lead field mapping
            let columns
            try {
                if (workflow.leadFieldMappingConfig) {
                    columns = await LeadsFieldMappingRepository.Update_LeadsFieldMapping_columns({
                        leadFieldMapId: workflow.leadFieldMappingConfig.id,
                        fields: updatedFields,
                    });
                } else {
                    columns = await LeadsFieldMappingRepository.LeadsFieldMapping_addColumn({
                        workflowId,
                        fields: columnDetails,
                    });
                }
            } catch (error) {
                throw new Error("Failed to update or create lead field mapping: " + error.message);
            }

            // 5️⃣ Return success response
            return {
                success: true,
                message: "Columns added successfully",
                columns
            };

        } catch (error) {
            console.error("❌ AddLeadColumns Error:", error.message);
            throw new Error(error.message || "Failed to add columns");
        }
    }
    ,

    async createLead({ adminUserId, leadsDetails }) {
        try {
            // fetch admin user
            const adminUser = await UserAuthRepository.findById(adminUserId);
            if (!adminUser) {
                throw new Error("Admin user not found");
            }

            // prepare data for repository
            const leadData = {
                ...leadsDetails,
                userId: adminUser.id,
                companyId: adminUser.companyId
            };



            // call repository
            const createdLead = await LeadsRepository.createLead({ data: leadData });
            console.log("createdLead", createdLead)
            if (!createdLead) {
                throw new Error("Failed to create lead");
            }

            return {
                success: true,
                message: "Lead registered successfully",
                lead: createdLead
            };
        } catch (error) {
            throw new Error(error.message || "Failed to create lead");
        }
    },

    async updateLead({ leadId, updatedData }) {

        try {


            const lead = await leadsRepository.findLeadById({ leadId })
          console.log("lead is ", lead)
            if (!lead) throw new Error("lead not found");

            const updatedLead = await leadsRepository.updateLead({ leadId, updatedData })

            console.log("updated lead is ",updatedLead)
      
            if (!updatedLead) throw new Error("failed to update lead")

            // convert to customer
            if (lead.status !== "CONVERTED" && updatedLead.status === "CONVERTED") {
                let customer = await CustomerRepository.findCustomerByEmail({ email: updatedLead.payload.email, workflowId: updatedLead.workflowId })
         console.log("customer is ", customer)
                // check customer exist or not
                if (!customer) {
                  const fine =   await CustomerRepository.createCustomer({
                        data: {
                            userId: updatedLead.userId,
                            companyId: updatedLead.companyId,
                            workflowId: updatedLead.workflowId,
                            assignedToId : updatedLead.assignedToId !== null ? updatedLead.assignedToId : null,
                            payload: updatedLead.payload,
                            tag: updatedLead.tag,
                            requirements: updatedLead.requirements,
                            note: updatedLead.note
                        }
                    })

                    console.log(fine)
                }
            }

            return {
                success: true,
                message: "Lead updated succesfully",
                lead: updatedLead
            }
        } catch (error) {
            throw new Error(error.message || "Failed to update lead");
        }

    }
    ,
    async deleteLead({ leadId }) {
        try {
            const lead = await leadsRepository.findLeadById({ leadId })
            if (!lead) throw new Error("Lead not found")

            const deletedLead = await leadsRepository.deleteLead({ leadId })

            return {
                success: true,
                message: "Lead deleted succesfully",
                lead: deletedLead
            }
        } catch (error) {
            throw new Error(error.message || "Failed to delete lead");
        }

    },

    async getCompanyLeads({ adminUserId }) {
        try {
            const adminUser = await UserAuthRepository.findById(adminUserId);

            const companyLeads = await CompanyRepository.companyLeads({ companyId: adminUser.companyId })

            return {
                success: true,
                message: "All company leads fetched",
                companyLeads
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch company lead");
        }
    },

    async GetAllWorkflow_Leads({ companyId }) {

        try {

            const {leads} = await CompanyRepository.companyLeads({ companyId})
            return {
                success: true,
                message: "All workflow leads fetched",
                leads
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch company customers");
        }
    },
    async getWorkflowLeads({ workflowId, companyId }) {
  console.log("hitting workerlow lead cont", workflowId, companyId)
        if (!workflowId && !companyId) {
            throw new Error("workflow or company details are missing")
        }
        try {
            const companyLeads = await LeadsRepository.getWorkflowLeads({ workflowId, companyId })
            console.log(companyLeads)
            return {
                success: true,
                message: "workflow leads fetched",
                companyLeads
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch workflow leads");
        }
    }
    ,
    async bulkUploadLead({ userId, workflowId,assignedUserIds, filePath }) {
        // console.log("hitting this")
        const User = await UserAuthRepository.findById(userId);
       const Employees = await CompanyRepository.getCompanyEmployees(User.companyId)
        if (!User) throw new Error("User not found");
        const companyId = User.companyId;

        const results = [];
        let assignees;

        if(Array.isArray(assignedUserIds) && assignedUserIds.length > 0){
            assignees = assignedUserIds
        }else{
            assignees = Employees?.users?.map((user) =>user.id) ?? []
        }



        // wrap csv parsing in a promise so we can await it
        await new Promise((resolve, reject) => {
            fs.createReadStream(filePath)
                .pipe(csv())
                .on('data', (data) => results.push(data))
                .on('end', () => resolve())
                .on('error', (err) => reject(err));
        });

        // console.log(results)
        // get existing leads to check for duplicates
        const existingLeads = await leadsRepository.CheckDuplicates_Csv(results, workflowId);
        // console.log("existingleads", existingLeads)

        const existingEmails = new Set(existingLeads.map((lead) => lead.email?.toLowerCase()));
        const existingPhones = new Set(existingLeads.map((lead) => lead.phone?.toLowerCase()));

        const newLeads = [];
        const duplicateLeads = [];

        results.forEach((lead) => {
            const email = lead.email?.toLowerCase();
            const phone = lead.phone?.toLowerCase();

            if (!email || !phone) return; // skip invalid rows

            if (existingEmails.has(email) || existingPhones.has(phone)) {
                duplicateLeads.push(lead); // mark as duplicate
            } else {
                newLeads.push({ ...lead, email, phone });
            }
        });

        let index = 0;
        // prepare data for Prisma
        const leadData = newLeads.map((lead) => {

            const assignedToId =  assignees.length > 0 ? assignees[index % assignees.length] : null;
            
             index++;

            return {
            payload: lead,
            workflowId,
            companyId,
            userId,
            assignedToId
        }
        });

        // console.log(leadData)
        // create new leads in DB
        const createdLeads = await leadsRepository.createBulkLead_Csv({ data: leadData });
        
// console.log("createdLeads", createdLeads)
        // return response with both new and duplicate leads
        return {
            success: true,
            message: "Uploaded CSV File Successfully",
            createdLeads,
            duplicateLeads
        };
    },

    async Export_csv({ status, priority, startDate, endDate, workflowId }) {
  try {
    let leads = [];

    const where = {};

    if (status) where.status = status;
    if (priority) where.priority = priority;

    if (startDate && endDate) {
      where.createdAt = {
        gte: startOfDay(new Date(startDate)),
        lte: endOfDay(new Date(endDate)),
      };
    }

    // ✅ Fetch leads safely
    if (workflowId === "all_leads") {
      leads = await leadsRepository.ExportAll_Workflow_CsvLeads({ where });
    } else {
      leads = await leadsRepository.ExportWorkflow_Specific_CsvLeads({
        where,
        workflowId,
      });
    }

    // ✅ No leads found
    if (!leads || leads.length === 0) {
      throw new Error("No leads found for export");
    }

    // ✅ Collect all unique payload keys
    const payloadKeys = [
      ...new Set(
        leads.flatMap((lead) =>
          lead.payload ? Object.keys(lead.payload) : []
        )
      ),
    ];

    const dynamicFields = payloadKeys.map((key) => ({
      label: key.toUpperCase(),
      value: key,
    }));

    const staticFields = [
      { label: "Requirements", value: "requirements" },
      {label:"Tags", value:"tag"},
      { label: "Status", value: "status" },
      { label: "Priority", value: "priority" },
      { label: "Note", value: "note" },
    ];

    const fields = [...dynamicFields, ...staticFields];

    // ✅ Normalize data for CSV
    const formattedLeads = leads.map(
      ({ payload = {}, requirements,tag, status, priority, note,  }) => ({
        ...payload,
        requirements: requirements?.join(", ") || "",
        tag: tag?.join(", ") || "",
        status,
        priority,
        note,
      })
    );

    const parser = new Parser({ fields });
    const csv = parser.parse(formattedLeads);

    console.log("✅ CSV export completed");
    return csv;

  } catch (error) {
    console.error("❌ CSV Export Error:", error);
    throw new Error("Failed to export leads");
  }
}


};

module.exports = LeadsService;
