const jwt = require('jsonwebtoken')


 const authMiddleware = (req, res, next)=>{
    console.log("inside auth middlware")
  const authHeader = req.headers.authorization;



  const token = authHeader.split(" ")[1]


console.log("token",token)

if(!token){

    res.user = null
   return res.status(401).json({ message: 'No token provided' });
}

try{
   
const decoded = jwt.verify(token, process.env.JWT_SECRET)

  // console.log("verified",decoded)

 req.user = decoded
//  console.log(req.user)
 next()
}
catch(err){
 console.log("❌ Invalid token:", err.message);
    return res.status(403).json({ message: "Invalid or expired token" });
}


}

module.exports = authMiddleware