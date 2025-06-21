const addClient = async (req, res) => {
  try {
    const { fields } = req.body;

    const name = fields?.name?.value;
    const email = fields?.email?.value;
    const phone = fields?.phone?.value || fields?.message?.value;

    console.log("🚀 New WordPress submission received:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phone);

    res.status(200).json({
      success: true,
      message: "Received submission successfully (not saved to DB)",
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
