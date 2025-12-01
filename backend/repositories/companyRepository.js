const prisma = require("../config/prisma")


const CompanyRepository = {
    async findByEmail(email) {
        return prisma.company.findUnique({
            where: { email }
        })
    },

    async findCompanyById({ companyId }) {

        return prisma.company.findUnique({
            where: { id: companyId },
            select:{
                leads:true,
                submission:true,
                customers:true
            }
        })
    },


    async create(data) {
        return prisma.company.create({
            data, include: { ownedBy: true, users: true }
        })

    },

    async companyLeads({ companyId }) {

        return prisma.company.findUnique({
            where: { id: companyId }, include: { leads: true }
        })
    },


        async Company_ManualLeads({ companyId }) {

        return prisma.company.findUnique({
            where: { id: companyId }, include: { manualLeads: true }
        })
    },

async companyWorkflows({companyId}){
   return prisma.company.findUnique({
            where: { id: companyId }, include: { workflow: {
                 include: {
        leadFieldMappingConfig: true,
        AppConnection:{
              select: {
                        id: true,
                        isActive: true,
                        app: {
                            select: {
                                id: true,
                                name: true,
                                iconUrl: true,
                                category: true,
                                appEvent: true
                            }
                        }
                    }
        },
        triggerConfig: {
                    include: {
                        fieldMappings: true
                    }
                },
      }
            }
                
             }
        })
},

async companyManualLeadCategory({companyId}){
   
   return prisma.company.findUnique({
            where: { id: companyId }, include: { manual_leads_category: {
                 include: {
        manualLeadsFieldMappingConfig: true
      }
            }
                
             }
        })
},
    async companySubmissions({ companyId }) {

        return prisma.company.findUnique({
            where: { id: companyId }, include: { submission: true }
        })
    },
    async companyCustomers({ companyId }) {

        return prisma.company.findUnique({
            where: { id: companyId },
            include: { customers: true }
        })
    },
    async getCompanyEmployees(companyId) {
        return prisma.company.findUnique({
            where: { id: companyId },
            select: {                   // ✅ use select here
                companyName: true,        // scalar field (string)
                users: {
                    where: {
                        role: { not: "ADMIN" }   // 🚀 exclude admin users
                    },                          // relation
                    select: {
                        id: true,
                        details: true
                    }
                }
            }
        });
    }

}


module.exports = CompanyRepository 