const Lead_Model = require('../../models/clinetModel')
const {Transform} = require('json2csv')

const Export_Leads = async(req, res)=>{
    const {status, priority, startDate, endDate} = req.body

}

module.exports = Export_Leads