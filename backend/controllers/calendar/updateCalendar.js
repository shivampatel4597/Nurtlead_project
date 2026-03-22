const Calendar = require('../../models/calendar');

const  updateCalendar = async (req, res) => {
  try {
    const updatedData = req.body;
    const {id} = req.params;

    console.log(updatedData, id)
    const calendarEve = await Calendar.findByIdAndUpdate(
      id,
      { $set: updatedData },
      { new: true }
    );

    if (!calendarEve) {
      return res.status(404).json({ error: 'event not found' });
    }

    res.status(200).json({ message: 'Calendar updated', calendarEve});
  } catch (err) {
    res.status(500).json({ error: 'Update failed', details: err.message });
  }
};

module.exports = updateCalendar;
