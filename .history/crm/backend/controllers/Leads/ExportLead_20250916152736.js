const Lead_Model = require('../../models/clinetModel')


const Export_Leads = async(req, res)=>{
    const {status, priority, startDate, endDate} = req.body
    console.log(status, priority, startDate, endDate)
}

module.exports = Export_Leads