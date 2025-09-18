const User_Auth_Model = require("../../models/")


const resetPassword = async(req, res)=>{
    const {id, token} = req.params;
    const {resetPassword} = req.body

}

module.exports = resetPassword