const express=require('express');
const pageRouter=express.Router();
const path=require('path');
pageRouter.get('/',(req,res)=>{res.sendFile(path.join(__dirname,'../Pages/home.html'))});
pageRouter.get('/about',(req,res)=>{res.sendFile(path.join(__dirname,'../Pages/about.html'))});

module.exports=pageRouter;