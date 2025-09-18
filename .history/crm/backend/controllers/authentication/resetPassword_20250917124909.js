const crypto = require('crypto')


const resetPassword = async(req, res)=>{
    const {id, token} = req.params;
    const {resetPassword} = req.body
    
}

module.exports = resetPassword