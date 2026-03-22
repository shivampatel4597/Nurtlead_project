const prisma = require("../config/prisma")

const AppRepository = {

    async CreateApp(appDetail){
  return prisma.appList.create({
    data:appDetail
  })},

  async CreateAppEvent(eventDetail){
return prisma.appEvent.create({
    data:eventDetail
  })
  },

  async workflowConnectToApp(appDetails){
    return prisma.appConnection.create({
      data:appDetails
    })
  },

  async getAll_App(){
    return prisma.appList.findMany({
      include:{
        appEvent:true
      }
    })
  },

      async getAppById({ appId}) {

        return prisma.appList.findUnique({
            where: { id: appId }
        })
    },
    
}

module.exports = AppRepository