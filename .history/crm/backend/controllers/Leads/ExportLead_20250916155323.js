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
    value: "createdAt", 
  },
    {
    label: "Time",
    value: "createdAt", 
  },
  {
    label: "Name",
    value: "title", 
  },
  {
    label: "Email",
    value: "email", 
  },
  {
    label: "Phone",
    value: "phone", 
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
    value: "note", 
  },
];
const json2csv = new Transform({fields, header:true})

cursor.pipe(json2csv).pipe(res)

cursor.on("end", ()=>{
    console.log("csv export completed")
})

cursor.on("error", (err) => {
      console.error("❌ Cursor error:", err);
      res.status(500).end("Error exporting data");
    });

  }catch(error){
 console.error("❌ Export error:", error);
    res.status(500).json({ error: "Failed to export tasks" });
  }
}

module.exports = Export_Leads