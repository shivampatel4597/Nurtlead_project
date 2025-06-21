const Submission = require("../../models/submission")

const addClient = async (req, res) => {
    try {
        // console.log(req.body.fields)
        const name = req.body.fields?.name?.value;
        const email = req.body.fields?.email?.value;
        const phone = req.body.fields?.phone?.value;
//  const name = req.body.name;
//         const email = req.body.email;
//         const phone = req.body.phone;

    
        const newClient = new Submission({ name, email, phone })
        const savedClient = await newClient.save()

        console.log(name, email, phone)
        res.status(200).send("OK");

    } catch (err) {
        res.status(500).json({
            message: "error saving client",
            error: err.message
        })
        console.log(err)
    }


}

module.exports = addClient