const prisma = require("../config/prisma")

const UserAuthRepository = {
    async create(data) {
        return prisma.userAuth.create({ data, include: { details: true }, })
    },

    async findByEmail({ email }) {
        return prisma.userAuth.findUnique({
            where: { email }, include: { details: true, }
        })
    },

    async findByGoogleId(){
      return prisma.userAuth.findUnique({
        where:{googleId}
      })
    },

    async findById(userId) {

        return prisma.userAuth.findUnique({
            where: { id: userId }, include: {

                company: true,
                createdTask: {
                    include: {
                        assignedTo: {
                            select: {
                                id: true, email: true,
                                details: true
                            }
                        }
                    }
                },
                assignedTask: {
                    include: {
                        assignedTo: {
                            select: {
                                id: true, email: true,
                                details: true
                            }
                        }
                    }
                }
            }
        })
    },

    async find_UserDetailsById(userId) {
        return prisma.userAuth.findUnique({
            where: { id: userId }, include: {
                details: true,
                company: {
                    select: {
                        id: true,
                        companyName: true
                    }
                }

            }
        })
    },

    async updateUser({ userId, companyId }) {
        return prisma.userAuth.update({
            where: { id: userId },
            data: {
                companyId
            }
        })
    },
    async logoutUser({ userId, refreshToken }) {
        return prisma.userAuth.update({
            where: { id: userId },
            data: {
                refreshToken
            }
        })
    },
    async saveRefreshToken({ userId, refreshToken }) {
        return prisma.userAuth.update({
            where: { id: userId },
            data: {
                refreshToken
            }
        })
    },


}

module.exports = UserAuthRepository