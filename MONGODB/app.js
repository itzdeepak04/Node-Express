import express from 'express';
import { mongo } from './db/mongoose.js';
import studentRouter from './router/studentRouter.js';
import cookieParser from 'cookie-parser';
const app=express();
app.use(express.json());
app.use(cookieParser());

app.use('/api/student',studentRouter)

mongo();
app.listen(8000,'localhost',()=>{
    console.log("http://localhost:8000");
});