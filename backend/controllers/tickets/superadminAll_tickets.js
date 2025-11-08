const Ticket_Model = require('../../models/ticketModel')


const superadminAll_tickets = async(req, res)=>{
  
  try{
         const allTickets = await Ticket_Model.find()
        //  console.log(allTickets)
        return res.status(200).json({allTickets})
    }
    catch(err){
    
       return res.status(500).json({error:"Server error "})

    }
}


module.exports = superadminAll_tickets 