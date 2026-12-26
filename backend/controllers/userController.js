const  mongoose = require("mongoose")
const User = require("../models/user")

const getMyProfile = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

  // GET /api/users
  const getAllUsers = async (req, res, next) => {

    try{
      const users = await User.find()
      .select("name email role createdAt")
      .sort({createdAt: -1});

      res.status(200).json({
        success: true,
        totalUsers: users.length,
        users,
      });

    }
    catch(error){
      next(error);
    }
};


// DELETE /api/users/:id
const deleteUser = async (req, res, next) => {
  try{
      const { id } = req.params;

       // Validate User ID
       if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).json({
          success: false,
          message: "Invalid User Id"
        })
       }

        // Find user
        const user = await User.findById(id);
        if(!user){
           return res.status(404).json({
        success: false,
        message: "User not found",
      });
        }

  // Prevent deleting own account
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You cannot delete your own account",
      });
    }

    // Prevent deleting another admin
    if (user.role === "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin accounts cannot be deleted",
      });
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
         
  }
  catch(error){
    next(error)
  }
}

module.exports = { getMyProfile, getAllUsers, deleteUser };