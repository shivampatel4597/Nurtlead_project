const prisma = require("../config/prisma")

const UserAuthRepository = {
    async create(data, tx = prisma) {
        return tx.userAuth.create({ data, include: { details: true }, })
    },

    async findSuperadmin({ role }) {
        return prisma.userAuth.findFirst({
            where: { role }, include: { details: true, }
        })
    },

    async findByEmail({ email }) {
        return prisma.userAuth.findUnique({
            where: { email }, include: { details: true, }
        })
    },

    async findByGoogleId({ googleId }) {
        return prisma.userAuth.findUnique({
            where: { googleId }
        })
    },

    async updateGoogleId({ email, googleId }) {
        return prisma.userAuth.update({
            where: { email },
            data: { googleId }
        })
    },

    async updateRefreshToken({ email, refreshToken }) {
        return prisma.userAuth.update({
            where: { email },
            data: { refreshToken }
        })
    },


    async updatePassword({ email, password }) {
        return prisma.userAuth.update({
            where: { email },
            data: { password }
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
                        createdBy: {   // ✅ creator details
                            select: {
                                id: true,
                                email: true,
                                details: true
                            }
                        },
                        assignedTo: {
                            select: {
                                id: true, email: true,
                                details: true
                            }
                        }
                    }
                },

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

    async updateUser({ userId, companyId }, tx = prisma) {
        return tx.userAuth.update({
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