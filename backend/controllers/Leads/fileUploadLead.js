const lead = require('../../models/clinetModel')
const csv = require('csv-parser')
const fs = require('fs')
const Company_Model = require("../../models/companyModel")


const bulkUploadLead = async(req, res)=>{
    if(!req.file) return res.status(404).json({message:"NO file uploaded"})

const userId = req.user.id
const workflowId = Number(req.body.workflowId)

 const results = [];
 const filePath  = req.file.path
 
//  const company = await Company_Model.findOne({ownedBy:userId})
//  const companyId = company._id

        fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (data)=> results.push(data))
        .on('end',
          
          async()=>{
            console.log("result are ", results)

          // const existingClient = await lead.find({ userId,
          //   $or:[
          //     {email : {$in: results.map(row => row.email)}},
          //     {phone : {$in: results.map(row => row.phone)}}
          //   ]
          // })

        //  const existingEmails = new Set(existingClient.map(client => client.email.toLowerCase()))
        //  const existingPhone =   new Set(existingClient.map(client => client.phone))


        //  const newClient = results.filter(row => 
        //    row.email && row.phone &&  !existingEmails.has(row.email.toLowerCase()) && !existingPhone.has(row.phone)
        //  ).map((row)=>({...row, userId, companyId}))

      //       try{
      //     await lead.insertMany(newClient);
      //     // Delete uploaded file after processing (optional cleanup)
      //   fs.unlinkSync(req.file.path)
      //   res.status(200).json({message: "Bulk uploaded succesfull", insertedLead: newClient.length})
      //       }
      //       catch (err) {
      //   res.status(500).json({ message: 'Error inserting clients', error: err.message });
      // }
        

        })
}

module.exports = bulkUploadLead
