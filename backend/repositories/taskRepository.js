const prisma = require("../config/prisma")



const TaskRepository = {
    async CreateTask({ taskDetails }) {
        return prisma.task.create({
            data: taskDetails,            include: { assignedTo:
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

        })
    },

    async FindTaskById({ taskId }) {
        return prisma.task.findUnique({
            where: { id: taskId },  
                
        })
    },

    
    async DeleteTask({ taskId }) {{
     return prisma.task.delete({
        where:{id:taskId}
     })
    }},

        async UpdateTask({ taskId, updatedTask }) {{
     return prisma.task.update({
        where:{id:taskId},
        data:updatedTask
     })
    }},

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

