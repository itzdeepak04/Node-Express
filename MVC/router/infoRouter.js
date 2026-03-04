const express=require('express');
const auth = require('../Authentication/auth');
const authorization = require('../Authentication/authorization');
const allStudentsData = require('../controller/infoController');
const infoRouter=express.Router();

infoRouter.get('/allStudents',auth,authorization,allStudentsData);
module.exports=infoRouter;