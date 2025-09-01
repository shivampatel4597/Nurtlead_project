const SubmittedLead = require("../../models/submission")
const addClient = async (req, res) => {

  try {
    console.log("hitting this")
  const fields = req.body.fields;
  
    console.log("see what i am getting here",req.body)
   console.log("id is ", req.query.id)
const { Name, Email, Number, Choose, ...rest } = req.body;


    const userId = req.query.id?.trim()
  const name = req.body.Name
  const email = req.body.Email
  const phone = req.body.Number
   const companyId = req.query.companyId?.trim()
  const choices = req.body.Choose?.split(",")
  const requirement = choices?.map((item)=> item.trim())

 let submittedClient =  new SubmittedLead({userId, name,email,phone, requirement, companyId, status:"inprogress", rest })
 await submittedClient.save()
  
res.status(200).json({
  data:submittedClient,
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
