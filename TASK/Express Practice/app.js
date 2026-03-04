import express from 'express';
import cookieParser from 'cookie-parser';
import { mongo } from './db/database.js';
import { userRouter } from './router/userRouter.js';

const app=express();
mongo();
app.use(express.json());
app.use(cookieParser());
app.use('/api/user', userRouter);

app.listen(8000,'localhost', ()=>{
    console.log('Server started at http://localhost:8000');
})