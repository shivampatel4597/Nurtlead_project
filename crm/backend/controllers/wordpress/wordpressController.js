const submission = require("../../models/submission")

const addClient = async (req, res) => {
    try {
        console.log(req.body.fields)
        // const name = req.body.fields?.name?.value;
        // const email = req.body.fields?.email?.value;
        // const phone = req.body.fields?.message?.value;

        // const submittedClient = await Client.findOne({ $or: [{ email }, { phone }] })

        // if (existingClient) {
        //     return res.status(400).json({
        //         success: false,
        //         message: 'Email or phone already exists',
        //     })
        // }
        // const newClient = new Client({ name, email, phone })
        // const savedClient = await newClient.save()

        // console.log(name, email, phone)
        // res.status(200).send("OK");

    } catch (err) {
        res.status(500).json({
            message: "error saving client",
            error: err.message
        })
        console.log(err)
    }


}

module.exports = addClient