const express = require('express');
const { registerUser, loginUser, currentUser } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();


router.post("/register",registerUser);

router.post("/login", loginUser)

router.get("/currentUser", authMiddleware, currentUser)


module.exports = router;
