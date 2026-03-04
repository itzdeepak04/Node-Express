const express=require('express');
const app=express();
const cookieParser=require('cookie-parser');
const path=require('path');
const myRouter = require('./Router/router.js');
// app.get('/',(req,res)=>{
//     console.log(req.app);
//     return res.json({message:'App printed'});
// })

app.use(express.json())
app.use(cookieParser());
// app.get('/',(req,res)=>{
//     console.log(req.body);
//     return res.json({message:'App printed'});
// })

// app.get('/',(req,res)=>{
//     console.log(req.hostname);
//     return res.json({message:'Hostname printed'});
// })

// app.get('/',(req,res)=>{
//     console.log(req.cookies);
//     return res.json({message:'Cookie printed'});
// })

// app.get('/student/:id',(req,res)=>{
//     console.log(req.params);
//     return res.json({message:'Params printed'});
// })

// app.get('/',(req,res)=>{
//     console.log(req.query);
//     return res.json({message:'Query printed'});
// })

// app.post('/',(req,res)=>{
//     let tokenCookie="Deepak"
//      res.cookie('token',tokenCookie);
//      return res.json({message:"Cookie Sent"});
// })

// app.post('/',(req,res)=>{
//      res.clearCookie('token');
//      return res.json({message:"Cookie Removed"});
// })

// app.post('/',(req,res)=>{

//      return res.sendStatus(101);
// })

// app.get('/',(request,response)=>{
//     console.log(request.headers);
//     return response.json({message:'Header received'});
// })



//MIDDLEWARE

// function m1(req,res,next)
// {
//     console.log('hello');
//     req.name='Snehasis';
//     next();
// }
// function m2(req,res,next)
// {
//     console.log('JSP');
//     req.name="Parida";
//     next();
// }

// app.use(m1,m2);
// app.get('/',(req,res)=>{
//     console.log(req.name);
//     return res.json({message:'Deepak'});
// })

// app.get('/about',(req,res)=>{
//     console.log(req.name);
//     return res.json({message:'About'});
// })

app.use('/student',myRouter)
app.listen(8000,'localhost',()=>{
    console.log('http://localhost:8000');
})