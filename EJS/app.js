const express=require('express');
const app=express();
const path=require('path');
const fs=require('fs');
const cookieParser=require('cookie-parser')
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'pages'));
app.use(cookieParser());
app.use(express.urlencoded());
app.get('/',(req,res)=>{
    const {username}=req.cookies;
    if(username)
    {
        res.render('home',{username})
    }
    else
    {
        res.render('home');
    }
})
app.get('/about',(req,res)=>{
    res.render('about');
})
app.get('/contact',(req,res)=>{
    res.render('contact');
})

app.get('/signup',(req,res)=>{
    res.render('signup')
})

app.get('/login',(req,res)=>{
    res.render('login')
})

app.post('/signup',(req,res)=>{
    const {username,password,age}=req.body;
    try {
        if(!username || !password || !age)
        {
            return res.render('signup',{message:"All Details are Mandatory"});
        }
        else
        {
            const storage=JSON.parse(fs.readFileSync(path.join(__dirname,'user.json'),'utf-8'));
            const isUser=storage.find((uname)=>uname.username===username);
            if(isUser)
            {
                return res.render('signup',{message:"Username already Exist"})
            }
            else
            {
                storage.push(req.body);
                fs.writeFileSync(path.join(__dirname,'user.json'),JSON.stringify(storage));
                return res.render('login');
            }

        }
            
        
    } catch (error) {
        
    }
})
app.post('/login',(req,res)=>{
    const {username,password}=req.body;
   try{
     if(!username || !password)
    {
       return res.render('login',{message:"All Details are Mandatory"})
    }
    const storage=JSON.parse(fs.readFileSync(path.join(__dirname,'user.json'),'utf-8'));
    const isUser=storage.find((usr)=>usr.username===username);
    if(!isUser)
    {
        res.render('login',{message:"Invalid Username"})
    }
    else
    {
        if(isUser.password!=password)
        {
            res.render('login',{message:"Invalid Password"})
        }
        else
        {
            res.cookie('username',username);
            res.redirect('/')
        }
    }
   }
   catch(error)
   {
    return res.render('login',{message:"Server Side Error"})
   }
})

app.post('/logout',(req,res)=>{
    res.clearCookie('username');
    res.redirect('/');
})

app.delete('/logout',(req,res)=>{
    res.clearCookie('username');
    res.json({status:true})
})
app.listen(8000,'localhost',()=>{
    console.log('http://localhost:8000');
})