import express from 'express';
import { handleUserLogin, handleUserSignup } from '../controller/userController.js';
export const userRouter=express.Router();

userRouter.post('/signup',handleUserSignup);
userRouter.post('/login',handleUserLogin);