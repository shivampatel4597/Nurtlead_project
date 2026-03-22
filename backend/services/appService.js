const AppRepository = require('../repositories/AppRepository')


const AppService = {
    async CreateApp({ appDetails }) {

        const appDetail = {
            name: appDetails.name, description: appDetails.description, iconUrl: appDetails.iconUrl
            , category: appDetails.category
        }
        const eventDetail = {

            eventName: appDetails.eventName,
            eventType: appDetails.eventType
        }
        try {
            const createdApp = await AppRepository.CreateApp(appDetail)
            const createEvent = await AppRepository.CreateAppEvent({ ...eventDetail, appId: createdApp.id })

            return {
                success: true,
                message: "app created successfully.",
                createdApp

            };
        } catch (error) {


            // You can also throw the error to be handled at the controller level
            throw new Error(error.message || "Failed to create app.");
        }

    },
    async getAll_Apps() {
        try {
            const apps = await AppRepository.getAll_App()

            return {
                success: true,
                message: "apps retrived successfully.",
                apps
            };
        } catch (error) {
            throw new Error(error.message || "Failed to get app.")
        }
    }
}


module.exports = AppService