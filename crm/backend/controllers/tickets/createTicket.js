const Ticket_Model  = require("../../models/ticketModel")
const {nanoid} = require("nanoid")
const createTicket = async(req, res)=>{

    try{
        const userId = req.user.id
    const {title, type, message} = req.body

    if(!title || !type ||!message ){
       return res.status(400).json({ message: "All fields are required" });
    }
    
    const newTicket = await Ticket_Model.create({raisedBy:userId, title, type, message, ticketNo: `TICKET-${nanoid(5)}`})
    res.status(201).json({message:"Ticket created successfully", newTicket})

    }catch(err){
        console.error(err)
       res.status(500).json({message:"error creating ticket"})
    }

    
}


module.exports = createTicket