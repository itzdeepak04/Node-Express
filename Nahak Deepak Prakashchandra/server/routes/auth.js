const express = require('express');
const userRouter = express.Router();
// const bcrypt = require('bcryptjs');
const bcrypt=require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const secretKey = "Deep@123";


userRouter.post('/signup', async (req,res)=>{
  try{
    const { name, email, password } = req.body;
    if(!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    let user = await User.findOne({ email });
    if(user) return res.status(400).json({ message: 'User already exists' });
    const hashed = await bcrypt.hash(password,10);
    user = new User({ name, email, password: hashed });
    await user.save();
    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, secretKey, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});


userRouter.post('/login', async (req,res)=>{
  try{
    const { email, password } = req.body;
    if(!email || !password) return res.status(400).json({ message: 'Missing fields' });
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({ message: 'Invalid credentials' });
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, secretKey, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  }catch(err){ console.error(err); res.status(500).send('Server error'); }
});

module.exports = userRouter;
