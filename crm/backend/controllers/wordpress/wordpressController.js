const SubmittedLead = require("../../models/submission")

const addClient = async (req, res) => {
  try {
    console.log("hitting this")
    console.log("see what i am getting here", req.body)
    console.log("id is ", req.query.id)

    // extract known fields
    const { Name, Email, Number, Choose, ...rest } = req.body

    const userId = req.query.id?.trim()
    const companyId = req.query.companyId?.trim()

    const name = Name
    const email = Email
    const phone = Number
    const choices = Choose?.split(",")
    const requirement = choices?.map((item) => item.trim())

    // ❌ rest has junk → filter it
    const unwantedKeys = [
      "Page URL",
      "User Agent",
      "Remote IP",
      "Powered by",
      "form_id",
      "form_name",
      "createdAt",
      "Time",
      "Date"
    ]

    let filteredRest = {}
    for (const key in rest) {
      if (!unwantedKeys.includes(key)) {
        filteredRest[key] = rest[key]
      }
    }

    let submittedClient = new SubmittedLead({
      userId,
      name,
      email,
      phone,
      requirement,
      companyId,
      status: "inprogress",
      rest: filteredRest, // ✅ only clean dynamic fields
    })

    await submittedClient.save()

    res.status(200).json({
      data: submittedClient,
      success: true,
      message: "You have successfully submitted your details.",
    })
  } catch (err) {
    console.error("❌ Error in webhook handler:", err)
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: err.message,
    })
  }
}

module.exports = addClient
