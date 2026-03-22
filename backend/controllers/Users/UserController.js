const UserService = require('../../services/userService')
const UserController = {

  async RegisterEmployee(req, res) {
    try {
const adminId = parseInt(req.user.id,10)
      const {   
        password,
        name,
        email,
        country,
        state,
        city,role,
        phone,
        isoCountry,
        status,
        address,
        gender } = req.body

      const userData = {
       
        email,
        password,
        role,
        userDetails: {
          name,

          country,
          state,
          email,
          city,
          gender,
          role,
          phone,
          isoCountry,
          status,
          address,
        },
      };

      // console.log(userData)
  
    const result = await UserService.RegisterEmployee({userData,   adminId})
console.log(result)
      return res.status(201).json({
       result,
    });
    } catch (error) {
      console.error("Register_User error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  },

  async updateUserProfile(req, res) {
    try {
      const userId = Number(req.user.id);
      const updatedData = req.body
      console.log(updatedData)
      const file = req.file

      const result = await UserService.updateUserProfile({ userId, updatedData, file })
      res.status(200).json({
        message: "Profile updated.",
       result
      });
    } catch (error) {
      console.error("updation error:", error);
      res.status(400).json({ message: error.message });
    }


  },

    async Adminupdate_UserProfile(req, res) {
    try {
       const { id } = req.params;
      const userId = parseInt(id, 10)
      const updatedData = req.body
      // console.log(updatedData)
      const file = req.file

      const result = await UserService.updateUserProfile({ userId, updatedData, file })
      res.status(200).json({
        message: "Profile updated.",
       result
      });
    } catch (error) {
      console.error("updation error:", error);
    res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Something went wrong"
  })
    }


  },

  async getAllUserEmployee(req,res){
    const adminId = parseInt(req.user.id,10)
    try{
  const result = await UserService.getUserEmployee(adminId)

        return res.status(200).json({
      data: result,
    }); 
    }catch(error){
      console.error("fetching user error:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  }

};

module.exports = UserController;
