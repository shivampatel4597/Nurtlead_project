const SubmittedLead = require("../../models/submission")
const addClient = async (req, res) => {

  try {
  const fields = req.body.fields;
    console.log("see what i am getting here",req.body)
  console.log("see what i am getting in body",req.body.fields )

  const name = fields?.name?.value;
  const email = fields?.email?.value;
  const phone = fields?.phone?.value;
 let submittedClient =  new SubmittedLead({name,email,phone})
 await submittedClient.save()
  
res.status(200).json({
  success: true,
  message: "Received submissio successfully",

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
