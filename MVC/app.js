const express=require('express');
const studentRouter = require('./router/studentRouter.js');
const trainerRouter = require('./router/trainerRouter.js');
const infoRouter = require('./router/infoRouter.js');
const app=express();

app.use(express.json());
app.use('/api/student',studentRouter)
app.use('/api/trainer',trainerRouter);
app.use('/api/info',infoRouter)
app.listen(8000,'localhost',()=>{
    console.log('http://localhost:8000');
})