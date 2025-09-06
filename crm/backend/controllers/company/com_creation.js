const Company = require('../../models/companyModel');
const User_Auth = require("../../models/user_Auth_Model");
const User = require("../../models/user_Model"); // Assuming this is where user details are stored
const bcrypt = require('bcrypt');
const ImageKit = require("imagekit");


const findOrCreateCompany = async (req, res) => {
  try {
      
    const {
      userName,
      password,
      name,
      email,
      website,
      companyName,
      country,state, city,
      phone,
      plan,
      plan_type,
      status,
      address,
    } = req.body;

    // ImageKit config
const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});





    // 1. Check if company already exists
    const existingCompany = await Company.findOne({ email });
    if (existingCompany) {
      console.log("company exist")
      return res.status(400).json({ message: "Company already exists" });
    }

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Create admin user
    const user = await new User_Auth({
      userName,
      email,
      password: hashedPassword,
      role: "admin",
    })

    let uploadResponse

    if(req.file){
     // Upload buffer to ImageKit
     uploadResponse = await imagekit.upload({
      file: req.file.buffer,
      fileName: req.file.originalname,
      folder: "/uploads", // optional folder
    }); 

    }else{
      uploadResponse = {
        url:"https://ik.imagekit.io/scalowebsociatein/user_default.jpg?updatedAt=1757148965006",
          fileId: null,
      }
    }

  

    // 4. Create company linked to user
    const companyCreated = await new Company({
      companyName,
      ownedBy: user._id,
      email,
      plan,
      plan_type,
      status,

    }).save();

    // 5. Link company ID to user
    user.company = companyCreated._id;
   const userCreated =await user.save();

    // 6. Create user details
    const newUserDetails = new User({
      userId: userCreated._id,
      name,
      email,
      website,
            role: "admin",
               country,state, city,
      phone,
      status,
      address,
      imageKitImage: uploadResponse.url,
        fileId: uploadResponse.fileId,
      userImage :req.file ?  {
     data:req.file.buffer,
     contentType: req.file.mimetype} :undefined
    });


    await newUserDetails.save();

    res.status(201).json({ message: `'${companyName}' registered successfully.` });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

module.exports = findOrCreateCompany;
