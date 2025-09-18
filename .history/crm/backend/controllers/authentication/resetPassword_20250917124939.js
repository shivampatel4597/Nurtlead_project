const User_Auth_Model = require("../../")


const resetPassword = async(req, res)=>{
    const {id, token} = req.params;
    const {resetPassword} = req.body

}

module.exports = resetPassword