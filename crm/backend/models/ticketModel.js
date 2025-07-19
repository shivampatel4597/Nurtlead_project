const mongoose = require('mongoose')



const ticket_schema =  new mongoose.Schema({
      title:{type:String, required:true},
      message:{type:String, required:true},
      type:{type:String, required:true},
      raisedBy:{type:mongoose.Schema.Types.ObjectId, ref:"User_Auth"}

},
 {
        timestamps:true
      }
)


module.exports = mongoose.Schema("Ticket", ticket_schema)