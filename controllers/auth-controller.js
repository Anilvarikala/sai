const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET;
const registerUser=async(req,res)=>{
try {
  const { email, password } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({
    email,
    password: hashedPassword,
  });
  await newUser.save();
  if(newUser){
    res.status(201).json({ message: "User registered successfully" });
  }else{
    res.status(400).json({ message: "Error registering user" });
  }
  const token = jwt.sign({ userId: newUser._id }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });

  
} catch (error) {
  res.status(500).json({ message: "Error registering user", error: error.message });
}
}
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({
        message: "User does not exist, please register",
        success: false,
      });
    }

    const matchPassword = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!matchPassword) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // ✅ Generate JWT Token
    const token = jwt.sign(
      { userId: existingUser._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // ✅ Send success response
    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: existingUser._id,
        email: existingUser.email,
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    });
  }
};
module.exports={registerUser,login}