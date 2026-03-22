const jwt = require('jsonwebtoken')


const authMiddleware = (req, res, next) => {


// console.log("hitting auth middlware")


  const token = req.cookies.accessToken



  if (!token) {

    res.user = null
    return res.status(401).json({ message: 'No token provided' });
  }

  try {

    const decoded = jwt.verify(token, process.env.JWT_SECRET)



    req.user = decoded
 
    next()
  }
  catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }


}

module.exports = authMiddleware