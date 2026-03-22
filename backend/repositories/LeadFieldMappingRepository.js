const prisma = require("../config/prisma")



const LeadsFieldMappingRepository = {
    async LeadsFieldMapping_addColumn({ workflowId, fields }) {
        return prisma.leadsFieldMappingsConfig.create({
            data: { workflowId, fields }
        })
    },

        async Update_LeadsFieldMapping_columns({leadFieldMapId, fields }) {
        return prisma.leadsFieldMappingsConfig.update({
            where:{id:leadFieldMapId},
            data: { fields }
        })
    },
}

module.exports = LeadsFieldMappingRepository