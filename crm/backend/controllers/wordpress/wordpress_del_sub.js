const Submissions = require("../../models/submission")




const delete_submission = async (req, res) => {
    const id = req.params.id

    try {
        const deletedSubmission = await Submissions.findByIdAndDelete(id)
        if (!deletedSubmission) return res.status(404).json({ message: "user not found" })
        res.json({ message: 'User deleted successfully' });

    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }

}

module.exports = delete_submission