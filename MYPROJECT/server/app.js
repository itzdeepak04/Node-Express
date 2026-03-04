import express from 'express';
import { mongoConnection } from './db/db.js';
import { userRouter } from './routes/userRouter.js';
const app=express();
mongoConnection();
app.use(express.json());
app.use('/api/v1/user',userRouter);
app.listen(5000,'localhost',()=>{
    console.log('http://localhost:5000');
});