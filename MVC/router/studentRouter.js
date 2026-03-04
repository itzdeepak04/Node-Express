const express=require('express');
const { studentSignup, studentLogin, studentDetails, studentDelete, updateSudentPassword } = require('../controller/studentController.js');
const auth = require('../Authentication/auth.js');
const studentRouter=express.Router();

studentRouter.post('/signup',studentSignup);
studentRouter.post('/login',studentLogin);
studentRouter.get('/profile',auth,studentDetails);
studentRouter.delete('/delete',auth,studentDelete);
studentRouter.patch('/update',auth,updateSudentPassword);

module.exports=studentRouter;