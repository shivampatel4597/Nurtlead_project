const SubmittedLead = require("../../models/submission")
const addClient = async (req, res) => {

  try {
  const fields = req.body.fields;
    console.log("see what i am getting here",req.body)
   console.log("id is ", req.query.id)

    const userId = req.query.userId
  const name = req.body.Name
  const email = req.body.Email
  const phone = req.body.Number
 let submittedClient =  new SubmittedLead({userId, name,email,phone})
 await submittedClient.save()
  
res.status(200).json({
  success: true,
  message: "You have successfully submitted your details.",

});

  } catch (err) {
    console.error("❌ Error in webhook handler:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    });
  }
};

module.exports = addClient;
