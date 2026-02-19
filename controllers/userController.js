const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jsonwebtoken = require('jsonwebtoken');


//@desc Register User
//@routes POST /api/register
// @access public
const registerUser = asyncHandler(async (req, res) => {

    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
        res.status(400);
        throw Error("All Fields are Required");
    }

    const userAvailable = await User.findOne({ email });

    if (userAvailable) {
        res.status(400);
        throw Error("User Already Registered");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const UserData = await User.create({
        userName: userName,
        email: email,
        password: hashedPassword
    });


    if (UserData) {
        res.status(201).json({
            message: "User Registered SuccessFully",
            user: {
                _id: UserData._id,
                email: UserData.email
            }

        })
    } else {
        res.status(400);
        throw new Error("User Data is not Valid");
    }

})


//@desc Login User
//@routes POST /api/login
// @access public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400);
        throw new Error("All fields are required");
    }

    //Check user is available or not
    const user = await User.findOne({ email });

    if(!user){
        res.status(404);
        throw new Error("User Not Found");
    }

    //compare password with userPassword
    const comparedpassword = await bcrypt.compare(password, user.password);

    if (user && comparedpassword) {
        const accessToken = jsonwebtoken.sign({
            user: {
                userName: user.userName,
                email: user.email,
                id: user.id
            }
        }, 
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" }
        )
        res.status(200).json({
            accessToken
        });
    } else{
        res.status(401);
        throw new Error("email or password is not valid")
    }
})

//@desc Gives Current User Information
//@routes GET /api/currentUser
// @access public
const currentUser = asyncHandler(async (req, res) => {
    res.json({
        message: "Current User Information",
        user: req.user
    });
})

module.exports = { registerUser, loginUser, currentUser };