const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

const { getMyProfile, getAllUsers, deleteUser } = require("../controllers/userController");

router.get("/me", protect, getMyProfile);

// Admin only: Get all users
router.get("/", protect,authorizeRoles("admin"), getAllUsers);

// Admin only: Delete a user
router.delete("/:id", protect,authorizeRoles("admin"), deleteUser);

module.exports = router;