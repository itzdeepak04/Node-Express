const express=require('express');
const app=express();
const fs=require('fs');
const path=require('path');
const cors=require('cors');

app.use(cors());
app.get('/',(req,res)=>{
    let userData=JSON.parse(fs.readFileSync(path.join(__dirname,'myuser.json')))
    return res.json(userData);
})
app.listen(8000,'localhost',()=>{
    console.log('http://localhost:8000');
})