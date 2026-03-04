import express from 'express';
import { userForgetPassword, userLogin, userSignup, userchangePassword, userotpVerify } from '../controller/userConteroller.js';

export const userRouter=express.Router();

userRouter.post('/signup',userSignup);
userRouter.post('/login', userLogin);
userRouter.post('/forgetPassword',userForgetPassword);
userRouter.post('/verifyOtp', userotpVerify);
userRouter.post('/changePassword', userchangePassword);