const prisma = require("../config/prisma")


const CompanyRepository = {
    async findAllCompanies() {
        return prisma.company.findMany({
            include: {
                ownedBy: {
                    select: {
                        email: true,
                        details: {
                            select: {
                                name: true
                            }
                        }
                    }
                }
            }
        });
    }

    ,
    async findByEmail(email) {
        return prisma.company.findUnique({
            where: { email }
        })
    },

    async findCompanyById({ companyId }) {

        return prisma.company.findUnique({
            where: { id: companyId },
            select: {
                leads: true,
                manualLeads:true,
                submission: true,
                customers: true,
                manualCustomers:true
            }
        })
    },


    async create(data, tx=prisma) {
        return tx.company.create({
            data, include: { ownedBy: true, users: true }
        })

    },
    // ------------company workflow leads and manual leads ----------------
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

    //-------------- company workflow category and manual lead categories------------------
    async companyWorkflows({ companyId }) {
        return prisma.company.findUnique({
            where: { id: companyId }, include: {
                workflow: {
                    include: {
                        _count:{
                          select:{
                            leads:true,
                            submission:true,
                            customers:true
                          }  
                        },
                        leadFieldMappingConfig: true,
                        AppConnection: {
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

    async companyManualLeadCategory({ companyId }) {

        return prisma.company.findUnique({
            where: { id: companyId }, include: {
                manual_leads_category: {
                    include: {
                        manualLeadsFieldMappingConfig: true,
                        _count:{
                            select:{
                                manualLeads:true,
                                manualCustomers:true
                            }
                        }
                    }
                }

            }
        })
    },

    // -------------company workflow submissions ----------------
    async companySubmissions({ companyId }) {

        return prisma.company.findUnique({
            where: { id: companyId }, include: { submission: true }
        })
    },

    // ----------company workflow customers and manual customers--------------
    async companyCustomers({ companyId }) {

        return prisma.company.findUnique({
            where: { id: companyId },
            include: { customers: true }
        })
    },
    async company_ManualCustomers({ companyId }) {

        return prisma.company.findUnique({
            where: { id: companyId },
            include: { manualCustomers: true }
        })
    },


    // -------------company employees  ----------------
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