const prisma = require("../config/prisma")


const TaskRepository = {
    async CreateTask({ taskDetails }) {
        return prisma.task.create({
            data: taskDetails
        })
    },

    async findTaskByRoles(roles, companyId) {
        return prisma.task.findMany({
            where: {
                assignedTo: {
                    some: {
                        role: { in: roles },
                        companyId
                    }
                }
            },
            include: { assignedTo:
                 { select: {
        id: true,
        email: true,
        role: true,
        companyId: true,
        details: true // <-- this gives UserDetails object
      }}, createdBy: { select: {
        id: true,
        email: true,
        role: true,
        companyId: true,
        details: true // <-- only UserDetails
      }}},
            orderBy: { createdAt: "desc" }
        })
    },

}

module.exports = TaskRepository

