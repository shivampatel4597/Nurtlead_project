const SubmissionRepository = require("../repositories/SubmissionRepository");
const UserAuthRepository = require("../repositories/userAuthRepository");
const leadsRepository = require("../repositories/leadsRepository")
const CustomerRepository = require('../repositories/customersRepository')
const CompanyRepository = require('../repositories/companyRepository');
const { Parser } = require('json2csv')
const { company } = require("../config/prisma");
const SubmissionService = {

    async getCompanySubmissions({ adminUserId }) {
        try {
            const adminUser = await UserAuthRepository.findById(adminUserId);

            const companySubmission = await CompanyRepository.companySubmissions({ companyId: adminUser.companyId })
            return {
                success: true,
                message: "All company submissions fetched",
                companySubmission
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch company submission");
        }
    },

       async GetAllWorkflow_Submissions({ companyId }) {

        try {

            const {submission} = await CompanyRepository.companySubmissions({ companyId})
            return {
                success: true,
                message: "All workflow submissions fetched",
                submission
            }
        } catch (error) {
            throw new Error(error.message || "Failed to fetch company customers");
        }
    },


       async getWorkflowSubmissions({ workflowId, companyId }) {
    
            if (!workflowId && !companyId) {
                throw new Error("workflow or company details are missing")
            }
            try {
                const companySubmission = await SubmissionRepository.getWorkflowSubmission({ workflowId, companyId })
                return {
                    success: true,
                    message: "workflow submission fetched",
                    companySubmission
                }
            } catch (error) {
                throw new Error(error.message || "Failed to fetch workflow submissions");
            }
        },

    async updateSubmission({ submissionId, updatedData }) {


        try {


            const submission = await SubmissionRepository.findSubmissionById({ submissionId })
            console.log(submission)

            if (!submission) throw new Error("submission not found");

            const updatedsubmission = await SubmissionRepository.updateSubmission({ submissionId, updatedData })
            console.log(updatedsubmission)
            if (!updatedsubmission) throw new Error("failed to update submission")

            // convert to customer
            if (submission.status !== "CONVERTED" && updatedsubmission.status === "CONVERTED") {
                console.log("inside this customer creation")
                let customer = await CustomerRepository.findCustomerByEmail({ email: updatedsubmission.payload.email, workflowId: submission.workflowId })

                // check customer exist or not
                if (!customer) {
                    await CustomerRepository.createCustomer({
                        data: {
                            userId: updatedsubmission.userId,
                            companyId: updatedsubmission.companyId,
                            workflowId: updatedsubmission.workflowId,
                            payload: updatedsubmission.payload,
                            requirements: updatedsubmission.requirements,
                            note: updatedsubmission.note
                        }
                    })
                }
            }

            return {
                success: true,
                message: "Submission updated succesfully",
                submission: updatedsubmission
            }
        } catch (error) {
            throw new Error(error.message || "Failed to update submission");
        }

    },

    async deleteSubmission({ submissionId }) {
        try {
            const submission = await SubmissionRepository.findSubmissionById({ submissionId })
            if (!submission) throw new Error("submission not found")

            const deletedSubmission = await SubmissionRepository.deleteSubmission({ submissionId })

            return {
                success: true,
                message: "Submission deleted succesfully",
                submission: deletedSubmission
            }
        } catch (error) {
            throw new Error(error.message || "Failed to delete submission");
        }

    },

    async Export_csv({ status, priority, startDate, endDate, workflowId }) {
        try {


            const where = {}
            if (status) where.status = status
            if (priority) where.priority = priority
            if (startDate && endDate) {
                where.createdAt = {
                    gte: startOfDay(new Date(startDate)), lte: endOfDay(new Date(endDate))
                }
            }


            const submissions = await SubmissionRepository.ExportWorkflow_Specific_CsvSubmissions({ where, workflowId })
            // console.log(leads)
            // If no workflow or no leads found, handle accordingly
            if (!submissions) {
                throw new Error(`submissions having workflowid ${workflowId} not found`);
            }


            const staticFields = [
                // { label: "date", value: "date" },
                // { label: "Time", value: "time" },
                { label: "Requirements", value: "requirements" },
                {label:"Tags", value:"tag"},
                { label: "Status", value: "status" },
                { label: "Priority", value: "priority" },
                { label: "Note", value: "note" },
            ]

            const dynamicFields = Object.keys(submissions[0].payload).map((field) => ({ label: field.toUpperCase(), value: field }))
            const fields = [...dynamicFields, ...staticFields]

            // console.log(fields)


            //   formatted fields
            const formattedSubmissions = submissions.map(({ payload,tag, requirements, status, priority, note, }) => ({

                ...payload,
                requirements: requirements?.join(", "), status, priority, note
, tag: tag?.join(", ")
            }));




            const parser = new Parser({ fields })
            const csv = parser.parse(formattedSubmissions)
            console.log('✅ CSV export completed')
            return csv


        } catch (error) {
            throw new Error(error.message || "Failed to export leads");
        }

    }
};

module.exports = SubmissionService;
