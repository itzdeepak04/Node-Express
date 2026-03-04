const express=require('express');
const { trainerSignup, trainerLogin, trainerDetails, trainerCreateAcc } = require('../controller/trainerController');
const auth = require('../Authentication/auth');
const authorization = require('../Authentication/authorization');
const trainerRouter=express.Router();

trainerRouter.post('/signup',trainerSignup);
trainerRouter.post('/login',trainerLogin);
trainerRouter.get('/profile',auth,trainerDetails);
trainerRouter.post('/:email',auth,authorization,trainerCreateAcc)

module.exports=trainerRouter;