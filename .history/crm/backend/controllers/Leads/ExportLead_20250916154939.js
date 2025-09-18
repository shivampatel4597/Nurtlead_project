const Lead_Model = require('../../models/clinetModel')
const {Transform} = require('json2csv')

const Export_Leads = async(req, res)=>{
    const {status, priority, startDate, endDate} = req.body
  const filter = {};
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (startDate || endDate) filter.dueDate = {};
  if (startDate) filter.dueDate.$gte = new Date(startDate);
  if (endDate) filter.dueDate.$lte = new Date(endDate);

   // Set CSV headers
  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=leads.csv");

  try{
const cursor = Lead_Model.find(filter).cursor()
const fields = [
  {
    label: "Date",
    value: "createdAt", // Assuming your task has a 'createdAt' field
  },
    {
    label: "Date",
    value: "createdAt", // Assuming your task has a 'createdAt' field
  },
  {
    label: "Name",
    value: "title", // Assuming the task title is the name
  },
  {
    label: "Email",
    value: "email", // Assuming you have an 'email' field
  },
  {
    label: "Phone",
    value: "phone", // Assuming you have a 'phone' field
  },
  {
    label: "Priority",
    value: "priority",
  },
  {
    label: "Status",
    value: "status",
  },
  {
    label: "Note",
    value: "note", // Assuming you have a 'note' field
  },
];


  }catch(error){

  }
}

module.exports = Export_Leads