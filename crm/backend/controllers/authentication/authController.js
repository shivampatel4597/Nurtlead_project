const bcrypt = require('bcrypt')
const User_Auth = require("../../models/user_Auth_Model")
const User = require('../../models/user_Model')
const jwt = require('jsonwebtoken')


const register = async (req, res)=>{

    try{
  console.log("reached here")
const {userName, password, role, name, email, gender, phone, status, department, position, address} = req.body
const existingUser = await User.findOne({email})

if(existingUser) return(res.status(400).json({message:"Email already exist"}))
   

const hashedPassword = await bcrypt.hash(password, 10)
 

// create user in User_Auth model

const newUser = new User_Auth({userName,email,password: hashedPassword, role})
console.log(newUser)
const savedUser = await newUser.save()

//  Create entry in UserDetails and reference savedUser._id
const new_details = new User({
      userId :  savedUser._id,
       name, email, gender, phone, status, department, position, address

     })

await new_details.save()
res.status(201).json({message: `user registerd with username ${userName}`})
    }
    catch(error){   
         console.error("Register error:", error);
        res.status(500).json(error)
    }

}

const login = async(req, res)=>{

    try{
        const {email, password} = req.body
  
    const user = await User.findOne({email}).populate("userId")

    if(!user){
     res.status(401).json({message: `Email not found`})
    }

       const userEmail = user.userId.email
    const userPassword = user.userId.password

    const isMatch = await bcrypt.compare(password, userPassword)

    if(!isMatch){
            
        return res.status(400).json({message : `Password not match`})
                }

    // generate token
    const token = jwt.sign({id: user._id, role: user.userId.role}, process.env.JWT_SECRET, {expiresIn:"7d"})

    res.status(200).json({token ,user:{user:user._id, email:user.email}, message: "Login is succesfull" })

    }
    catch(err){  
         res.status(500).json({message: "something went wrong"}) 
    }
  

}

module.exports = {register, login}