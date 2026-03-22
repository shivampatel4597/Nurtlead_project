const Announc_Model = require("../../models/announcementModel")

const deleteAnnouncement = async (req, res) => {
    const id = req.params.id
   

    try {
        const deletedAnnouncement = await Announc_Model.findByIdAndDelete(id)
        if (!deletedAnnouncement) return res.status(404).json({ message: "announcement not found" })
        res.json({ message: 'Announcement deleted ' , data:deletedAnnouncement });

    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }

}

module.exports = deleteAnnouncement 