const Lead_Model = require('../../models/clinetModel')
const { Transform } = require('json2csv')

const Export_Leads = async (req, res) => {
  const { status, priority, startDate, endDate } = req.body

  const filter = {}
  if (status) filter.status = status
  if (priority) filter.priority = priority
  if (startDate || endDate) filter.dueDate = {}
  if (startDate) filter.dueDate.$gte = new Date(startDate)
  if (endDate) filter.dueDate.$lte = new Date(endDate)

  // Set CSV headers
  res.setHeader('Content-Type', 'text/csv')
  res.setHeader('Content-Disposition', 'attachment; filename=leads.csv')

  try {
    // Important: use .lean() to get plain JSON instead of mongoose docs
    const cursor = Lead_Model.find(filter).lean().cursor()

    const fields = [
      {
        label: 'Date',
        value: (row) => new Date(row.createdAt).toLocaleDateString(),
      },
      {
        label: 'Time',
        value: (row) => new Date(row.createdAt).toLocaleTimeString(),
      },
      { label: 'Name', value: 'title' },
      { label: 'Email', value: 'email' },
      { label: 'Phone', value: 'phone' },
      { label: 'Priority', value: 'priority' },
      { label: 'Status', value: 'status' },
      { label: 'Note', value: 'note' },
    ]

    const json2csv = new Transform({ fields, header: true })

    cursor.pipe(json2csv).pipe(res)

    cursor.on('end', () => {
      console.log('✅ CSV export completed')
    })

    cursor.on('error', (err) => {
      console.error('❌ Cursor error:', err)
      if (!res.headersSent) {
        res.status(500).end('Error exporting data')
      }
    })
  } catch (error) {
    console.error('❌ Export error:', error)
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to export tasks' })
    }
  }
}

module.exports = Export_Leads
