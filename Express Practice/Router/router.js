const express=require('express');
const { homeFunc, aboutFunc } = require('../Controller/controller');
const myRouter=express.Router();

myRouter.get('/',homeFunc)

myRouter.get('/about',aboutFunc)

module.exports=myRouter;