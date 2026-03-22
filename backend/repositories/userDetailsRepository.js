const prisma = require("../config/prisma")

const userDetailsRepository = {
    async create(data, tx=prisma) {
        return tx.userDetails.create({ data })
    },

    async updateGoogleProfileImage({ email, userImage }) {
        return prisma.userDetails.update({
            where: { email },
            data: { userImage }
        })
    },


        async updateDetails({ userId, updatedData }) {
        return prisma.userDetails.update({
            where: { userId },
            data: { ...updatedData}
        })
    },

    async findByEmail({ email }) {
        return prisma.userDetails.findUnique({
            where: { email }
        })
    },
}

module.exports = userDetailsRepository