const AppService = require('../../services/appService')



const ThirdParty_AppCreation_Controller = {
async CreateApp(req, res){

const {name, description , iconUrl, category, eventName, eventType} = req.body
const appDetails = {name, description , iconUrl, category, eventName, eventType}



try{
const result = await AppService.CreateApp({appDetails})
     return res.status(200).json({
 
        data: result,
      });
}
catch(error){
return res.status(500).json({
        success: false,
        message: "Something went wrong while creating app",
        error: error.message,
      });
}
},

async getApps(req, res){
const result = await AppService.getAll_Apps()
     return res.status(200).json({
 
        data: result,
      });
}
}

module.exports = ThirdParty_AppCreation_Controller
