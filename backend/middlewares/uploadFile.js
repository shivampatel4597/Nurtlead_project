const multer = require('multer')
const path = require('path')

// configure store

const storage = multer.diskStorage({
    destination: (req, file, cb)=>{
        cb(null, '././uploading');
     },
     filename: (req, file, cb)=>{
        cb(null, Date.now()+ path.extname(file.originalname))
     }

})

const upload = multer({
    storage
})


module.exports = upload