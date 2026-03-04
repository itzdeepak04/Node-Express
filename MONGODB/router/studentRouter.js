import express from 'express';
import { studentChangePassword, studentForgetPassword, studentLogin, studentSignup, studentVerifyOtp } from '../Controller/studentController.js';
const studentRouter=express.Router();

studentRouter.post('/',studentSignup);
studentRouter.post('/login',studentLogin);
studentRouter.post('/forgotPassword',studentForgetPassword);
studentRouter.post('/verifyOtp',studentVerifyOtp);
studentRouter.post('/changePassword',studentChangePassword)

export default studentRouter;