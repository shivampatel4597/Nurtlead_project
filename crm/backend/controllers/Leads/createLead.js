const Client =  require('../../models/clinetModel')

const createClient = async(req,res)=>{

    try{
           const {name, email, phone} = req.body

          const user = new Client({name, email, phone})
            await user.save()
            res.status(200).send("OK")
    }
  catch(err){
      res.status(500).json({
            message: "error saving client",
            error: err.message
        })
  }
}

module.exports = createClient