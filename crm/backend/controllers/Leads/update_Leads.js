
const lead = require('../../models/clinetModel')

const updateLead = async(req,res)=>{
    try{
        const updatedData = req.body
        console.log(updatedData)
        const updatedLead = await lead.findByIdAndUpdate(req.params.id, {
            $set: updatedData
        },
    {new : true})
    res.status(200).json({message:"Updated succesfully"})

    }

    catch(err){
        res.status(500).json({error:"update failed"})
    }
}

module.exports = updateLead