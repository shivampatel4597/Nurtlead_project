const prisma = require("../config/prisma")

const userDetailsRepository ={
    async create(data){
        return prisma.userDetails.create({data})
    },

    
    async findByEmail({ email }) {
        return prisma.userDetails.findUnique({
            where: { email }
        })
    },
}

module.exports = userDetailsRepository