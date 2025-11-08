const Task_Model = require('../../models/taskModel')




const deleteTask = async (req, res) => {
    const id = req.params.id

       try {
        const deletedTask = await Task_Model.findByIdAndDelete(id)
        if (!deletedTask) return res.status(404).json({ message: "task not found" })
        res.json({ message: 'Task deleted successfully', deletedTask });

    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }

}

module.exports = deleteTask