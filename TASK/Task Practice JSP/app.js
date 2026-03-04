const express=require('express');
const mongoose=require('mongoose');
const app=express();

app.listen(5000,'localhost',()=>{
    console.log('http://localhost:5000');
})
