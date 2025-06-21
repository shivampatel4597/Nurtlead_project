const addClient = async (req, res) => {

  try {
         console.log("hitting")

    console.log(req.body.fields)

  
res.status(200).json({
  success: true,
  message: "Received submission successfully",
  data: req.body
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
