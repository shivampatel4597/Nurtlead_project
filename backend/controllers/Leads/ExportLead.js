const Lead_Model = require('../../models/clinetModel')
const { Parser } = require('json2csv')
const { format } = require('date-fns')
const Export_Leads = async (req, res) => {


  const { status, priority, startDate, endDate } = req.body

  const filter = {}
  if (status) filter.status = status
  if (priority) filter.priority = priority
  if (startDate || endDate) filter.createdAt = {}
  if (startDate) filter.createdAt.$gte = new Date(startDate)
  if (endDate) filter.createdAt.$lte = new Date(endDate)

  try {
    let leads = await Lead_Model.find(filter).lean()

    if (!leads.length) {
      return res.status(200).send('No leads found')
    }

    leads = leads.map((lead) => ({
      ...lead, date: lead.createdAt ? format(new Date(lead.createdAt), "dd-MM-yyyy") : "",
      time: lead.createdAt ? format(new Date(lead.createdAt), "hh:mm a") : ""
    }))

    const fields = [
      { label: "Date", value: "date" },
      { label: "Time", value: "time" },
      { label: "Name", value: "name" },
      { label: "Email", value: "email" },
      { label: "Phone", value: "phone" },
      { label: "Status", value: "status" },
      { label: "Priority", value: "priority" },
      { label: "Note", value: "note" }
    ]
    const parser = new Parser({ fields })
    const csv = parser.parse(leads)

    res.setHeader('Content-Type', 'text/csv')
    res.setHeader('Content-Disposition', 'attachment; filename=leads.csv')
    res.send(csv)

    console.log('✅ CSV export completed')
  } catch (error) {
    console.error('❌ Export error:', error)
    res.status(500).json({ error: 'Failed to export leads' })
  }
}

module.exports = Export_Leads
