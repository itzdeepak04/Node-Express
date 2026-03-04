const express = require('express');
const cors = require('cors');
const dbconnection = require('./db/mongodb.js');
const userRouter = require('./routes/auth.js');
const taskRouter=require('./routes/tasks.js')

const app = express();
dbconnection();
app.use(cors());
app.use(express.json());


app.use('/api/auth', userRouter);
app.use('/api/tasks',taskRouter);

app.get('/', (req,res)=> res.send('MERN Task API running'));

app.listen(5000,'localhost',()=>{
  console.log('http://localhost:5000');
});
