// const { findByIdAndUpdate } = require("../../models/user_Auth_Model")
const user = require("../../models/user_Model")
const userDetails = require("../../models/user_Model")
const ImageKit = require("imagekit");
const updateProfile = async(req, res)=>{
    try{
  const updatedData = req.body
const userId = req.user.id
console.log(userId)
  console.log("update profile",updatedData)
  // console.log("this is",req.file)

    // ImageKit config
const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

  const existingUser = await user.findOne({userId})
  console.log("existinguser",existingUser)


  if(req.file){

//   delete imagekit image
  if (existingUser?.fileId) {
    console.log("inside this")
        await imagekit.deleteFile(existingUser.fileId);
      }
      
      console.log("now here")
      const uploadResponse = await imagekit.upload({
            file: req.file.buffer,
        fileName: req.file.originalname,
      })
  console.log("uploaderesoisbse", uploadResponse)

    //   now image changes add in updated data
    updatedData.imageKitImage =  uploadResponse.url
    updatedData.fileId  = uploadResponse.fileId

  } else{

 // No new file uploaded -> keep old image
  updatedData.imageKitImage = existingUser.imageKitImage;
  updatedData.fileId = existingUser.fileId;

  }


   


// update user with new data
const updateUser = await userDetails.findOneAndUpdate({userId}, 
    {$set:updatedData},
    { new: true, runValidators: true }
)

console.log(updateUser)
    res.status(200).json({
      message: "Profile updated successfully",
      user: updateUser,
    });

    }
    catch(err){
      console.log("getting error")
 res.status(500).json({error:"update failed"})
    }
}

module.exports = updateProfile
