const Task = require('../../models/taskModel');

const update_task = async (req, res) => {
  try {
    console.log(req.body)
    const updatedData = req.body;
    const id = req.params.id;

    console.log("updated",updatedData)
    const task = await Task.findByIdAndUpdate(
      id,
      { $set: updatedData },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(200).json({ message: 'Task updated', task });
  } catch (err) {
    res.status(500).json({ error: 'Update failed', details: err.message });
  }
};

module.exports = update_task;
