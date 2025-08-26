const submissions = require("../../models/submission");
const Customer = require("../../models/customer");

const update_sub = async (req, res) => {
  console.log("reaching inside update controller");
  try {
    const updatedData = req.body;
    const submissionId = req.params.id;

    const submission = await submissions.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ error: "Submission not found" });
    }

   

    // Update submission fields
    Object.assign(submission, updatedData);


    // Save changes (triggers Mongoose hooks, timestamps, validation, etc.)
    const updatedSubmission = await submission.save();

    // Create Customer if converted and doesn't exist
    if (updatedSubmission.status === "converted") {
      const customerExist = await Customer.findOne({ email: updatedSubmission.email });
      if (!customerExist) {
        await Customer.create({
          userId: updatedSubmission.userId,
          name: updatedSubmission.name,
          email: updatedSubmission.email,
          phone: updatedSubmission.phone,
          status: updatedSubmission.status,
          priority: updatedSubmission.priority,
          note: updatedSubmission.note,
          requirement: updatedSubmission.requirement,
        });
      }
    }

    res.status(200).json({ message: "Updated successfully", data: updatedSubmission });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update failed" });
  }
};

module.exports = update_sub;
