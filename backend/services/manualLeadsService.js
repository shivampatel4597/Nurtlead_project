const LeadsRepository = require("../repositories/leadsRepository");
const UserAuthRepository = require("../repositories/userAuthRepository");
const leadsRepository = require("../repositories/leadsRepository")
const CustomerRepository = require('../repositories/customersRepository')
const ManualCustomerRepository = require('../repositories/ManualCustomersRepository')
const CompanyRepository = require('../repositories/companyRepository')
const ManualLeadsRepository = require('../repositories/ManualLeadsRepository')
const ManualLeadsCategory_Repository = require('../repositories/ManualLeadsCategoryRepository')

const { Parser } = require('json2csv')
const { format, startOfDay, endOfDay } = require('date-fns')
const fs = require('fs')
const csv = require('csv-parser')
const ManualLeadsService = {

    async AddLeadColumns({ adminUserId, manualLeadCategoryId, columnDetails }) {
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
            let manualLeadCategory;
            try {
                manualLeadCategory = await ManualLeadsCategory_Repository.findById(manualLeadCategoryId);
                if (!workflow) throw new Error("manual lead category not found");
            } catch (error) {
                throw new Error("Failed to fetch lead category: " + error.message);
            }


            // 3️⃣ Merge existing fields with new columns
            const existingFields = manualLeadCategory.manualLeadsFieldMappingConfig?.fields || [];

            const updatedFields = [...existingFields, ...columnDetails];


            // 4️⃣ Update or create lead field mapping
            let columns
            try {
                if (manualLeadCategory.manualLeadsFieldMappingConfig) {
                    columns = await ManualLeadsCategory_Repository.Update_manualLeadsFieldMap_columns({
                        leadFieldMapId: manualLeadCategory.manualLeadsFieldMappingConfig.id,
                        fields: updatedFields,
                    });
                } else {
                    columns = await ManualLeadsCategory_Repository.Manual_leadCategory_addColumn({
                        manualLeadCategoryId,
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
    },

    async create_ManualLead({ UserId, leadsDetails }) {
        try {
            // fetch admin user
            const User = await UserAuthRepository.findById(UserId);
            if (!User) {
                throw new Error("User not found");
            }

            // prepare data for repository
            const leadData = {
                ...leadsDetails,
                userId: User.id,
                companyId: User.companyId
            };




            // call repository
            const createdLead = await ManualLeadsRepository.Create_ManualLead({ data: leadData });

            if (!createdLead) {
                throw new Error("Failed to create manual lead");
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

    async UpdateManual_Lead({ manualLeadId, updatedData }) {


        try {


            const lead = await ManualLeadsRepository.findManualLead_ById({ manualLeadId })

            if (!lead) throw new Error("lead not found");

            const updatedLead = await ManualLeadsRepository.update_ManualLead({ manualLeadId, updatedData })

            if (!updatedLead) throw new Error("failed to update lead")

            // convert to customer
            if (lead.status !== "CONVERTED" && updatedLead.status === "CONVERTED") {
                let customer = await ManualCustomerRepository.Find_ManualCustomer_ByEmail({ email: updatedLead.payload.email, manualLeadCategoryId: updatedLead.manualLeadCategoryId })

                // check customer exist or not
                if (!customer) {
                    await ManualCustomerRepository.Create_ManualCustomer({
                        data: {
                            userId: updatedLead.userId,
                            companyId: updatedLead.companyId,
                            manualLeadCategoryId: updatedLead.manualLeadCategoryId,
                            assignedToId : updatedLead.assignedToId !== null ? updatedLead.assignedToId : null,
                            payload: updatedLead.payload,
                            tag: updatedLead.tag,
                            requirements: updatedLead.requirements,
                            note: updatedLead.note
                        }
                    })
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
    async Delete_ManualLead({ manualLeadId }) {
        try {
            const lead = await ManualLeadsRepository.findManualLead_ById({ manualLeadId })
            if (!lead) throw new Error("Lead not found")

            const deletedLead = await ManualLeadsRepository.delete_ManualLead({ manualLeadId })

            return {
                success: true,
                message: "Lead deleted succesfully",
                lead: deletedLead
            }
        } catch (error) {
            throw new Error(error.message || "Failed to delete lead");
        }

    },




    async GetCompany_ManualLeads({ UserId }) {
        try {
            const User = await UserAuthRepository.findById(UserId);

            const companyLeads = await CompanyRepository.Company_ManualLeads({ companyId: User.companyId })

            return {
                success: true,
                message: "All company manual  leads fetched",
                companyLeads
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch company manual lead");
        }
    },

    async GetAllManual_Leads({ companyId }) {

        try {

            const { manualLeads } = await CompanyRepository.Company_ManualLeads({ companyId })
            return {
                success: true,
                message: "All manual leads fetched",
                manualLeads
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch company manual leads");
        }
    },

    async getManualCategory_Leads({ manualLeadCategoryId, companyId }) {

        if (!manualLeadCategoryId && !companyId) {
            throw new Error("manual categoryId  or companyId is  missing")
        }
        try {
            const companyManualLeads = await ManualLeadsRepository.getManualCategory_Leads({ manualLeadCategoryId, companyId })
            return {
                success: true,
                message: "All manual category leads fetched",
                companyManualLeads
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch manual category leads");
        }
    }
    ,
    // ManualLeadService.js
    async bulkUpload_ManualLead({ userId, manualLeadCategoryId,assignedUserIds, filePath }) {
        
        const user = await UserAuthRepository.findById(userId);
          const Employees = await CompanyRepository.getCompanyEmployees(user.companyId)
        if (!user) throw new Error("User not found");

        const companyId = user.companyId;


        let assignees;

        if(Array.isArray(assignedUserIds) && assignedUserIds.length > 0){
            assignees = assignedUserIds
        }else{
            assignees = Employees?.users?.map((user) =>user.id) ?? []
        }

        // 1️⃣ Get ALL existing emails & phones from DB
        const existingLeads =
            await ManualLeadsRepository.CheckDuplicates_Csv(manualLeadCategoryId);

        const emailSet = new Set(
            existingLeads
                .map(l => l.email?.trim().toLowerCase())
                .filter(Boolean)
        );

        const phoneSet = new Set(
            existingLeads
                .map(l => l.phone?.trim())
                .filter(Boolean)
        );

        const newLeads = [];
        const duplicateLeads = [];

        // 2️⃣ Stream CSV file
        await new Promise((resolve, reject) => {
            fs.createReadStream(filePath)
                .pipe(csv())
                .on("data", (lead) => {
                    const email = lead.email?.trim().toLowerCase();
                    const phone = lead.phone?.trim();

                    if (!email || !phone) return;

                    // 🔥 APPLICATION-LEVEL UNIQUENESS
                    if (emailSet.has(email) || phoneSet.has(phone)) {
                        duplicateLeads.push(lead);
                        return;
                    }

                    // 🔐 Lock for this request
                    emailSet.add(email);
                    phoneSet.add(phone);

                    newLeads.push({
                            ...lead,
                            email,
                            phone,
                        
                    });
                })
                .on("end", resolve)
                .on("error", reject);
        });
// console.log("new leads are", newLeads)

  
        let index = 0;
        // prepare data for Prisma
        const leadData = newLeads.map((lead) => {

            const assignedToId =  assignees.length > 0 ? assignees[index % assignees.length] : null;
            
             index++;

            return {
            payload: lead,
            manualLeadCategoryId,
            companyId,
            userId,
            assignedToId
        }
        });

        // 3️⃣ Bulk insert ONLY unique leads
        const createdLeads =
            await ManualLeadsRepository.createBulkManualLead_Csv({
                data: leadData,
            });

        // 4️⃣ Cleanup uploaded file
        fs.unlink(filePath, () => { });

        return {
            success: true,
            message: "Uploaded CSV file successfully",

            createdLeads
            ,
            duplicateLeads:duplicateLeads.length,
        };
    }
    ,
    async Export_csv({
        status,
        priority,
        startDate,
        endDate,
        manualLeadCategoryId,
    }) {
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

            if (manualLeadCategoryId == "all_leads") {
                // ✅ Fetch all leads safely
                leads =
                    await ManualLeadsRepository.ExportAll_Manual_CsvLeads({
                        where,
                    });
            } else {
                // ✅ Fetch manual leads safely
                leads =
                    await ManualLeadsRepository.ExportLeadCategory_Specific_CsvLeads({
                        where,
                        manualLeadCategoryId,
                    });
            }



            // ✅ No leads found
            if (!leads || leads.length === 0) {
                throw new Error(
                    `No leads found for manual category ${manualLeadCategoryId}`
                );
            }

            // ✅ Collect all unique payload keys (SAME AS WORKFLOW)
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
                { label: "Requirement", value: "requirement" },
                {label:"Tags", value:"tag"},
                { label: "Status", value: "status" },
                { label: "Priority", value: "priority" },
                { label: "Note", value: "note" },
            ];

            const fields = [...dynamicFields, ...staticFields];

            // ✅ Normalize data for CSV (IMPORTANT)
            const formattedLeads = leads.map(
                ({ payload = {}, requirement, tag,status, priority, note }) => ({
                    ...payload,
                    requirement: requirement?.join(", ") || "",
                    tag: tag?.join(", ") || "",
                    status,
                    priority,
                    note,
                })
            );

            const parser = new Parser({ fields });
            const csv = parser.parse(formattedLeads);

            console.log("✅ Manual leads CSV export completed");
            return csv;

        } catch (error) {
            console.error("❌ Manual CSV Export Error:", error);
            throw new Error("Failed to export manual leads");
        }
    }


};

module.exports = ManualLeadsService;
