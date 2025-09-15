const Announc_Model = require("../../models/announcementModel")

const deleteAnnouncement = async (req, res) => {
    const id = req.params.id
    console.log(id)

    // try {
    //     const deletedLead = await lead.findByIdAndDelete(id)
    //     if (!deletedLead) return res.status(404).json({ message: "user not found" })
    //     res.json({ message: 'User deleted successfully' });

    // } catch (err) {
    //     res.status(500).json({ message: 'Server error' });
    // }

}

module.exports = deleteAnnouncement 