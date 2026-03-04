const express=require('express');
const app=express();
const fs=require('fs');
const path=require('path');
const cookieParser=require('cookie-parser');
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'pages'));
app.use(cookieParser());
app.use(express.urlencoded());
app.get('/',(req,res)=>{
    const {name}=req.cookies;
    if(name)
    {
        res.render('home',{name})
    }
    else
    {
        res.render('home');
    }
})
app.get('/home',(req,res)=>{
    res.redirect('/');
})

app.get('/about',(req,res)=>{
    const {name}=req.cookies;
    if(name)
    {
        res.render('about',{name})
    }
    else
    {
        res.render('about');
    }
})

app.get('/contact',(req,res)=>{
    const {name}=req.cookies;
    if(name)
    {
        res.render('contact',{name})
    }
    else
    {
        res.render('contact');
    }
})

app.get('/signup',(req,res)=>{
    res.render('signup')
})

app.get('/signup',(req,res)=>{
    res.render('signup')
})

app.get('/login',(req,res)=>{
    res.render('login')
})


app.post('/signup',(req,res)=>{
    const {name,dob,email,password, confirmPass}=req.body;
    if(!name|| !dob || !email || !password || !confirmPass)
    {
        res.render('signup',{message:"All details are mandatory"})
    }
    else if(password !=confirmPass)
    {
        res.render('signup',{message:"Password and ConfirmPassword are not matching"})
    }
    else
    {
    const storage=JSON.parse(fs.readFileSync(path.join(__dirname,'users.json'),'utf-8'))
    const isUser=storage.find((e)=>e.email==email);
    if(isUser)
    {
        res.render('signup',{message:"Email already Exist"})
    }
    else
    {
        storage.push(req.body);
        fs.writeFileSync(path.join(__dirname,'users.json'),JSON.stringify(storage));
        res.render('login');

    }
    }
})

app.post('/login',(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password)
    {
        res.render('login',{message:"All details are mandatory"});
    }
    else
    {
        const storage=JSON.parse(fs.readFileSync(path.join(__dirname,'users.json'),'utf-8'));
        const isUser=storage.find((e)=>e.email==email);
        if(!isUser)
        {
            res.render('login',{message:"Invalid Email"})
        }
        else
        {
            if(isUser.password !=password)
            {
                res.render('login',{message:"Invalid Password"})
            }
            else
            {
                res.cookie('name',isUser.name);
                res.redirect('/');
            }
        }
    }
})

app.delete('/logout',(req,res)=>{
    res.clearCookie('name');
    res.json({status:true})
})
app.listen(8000,'localhost',()=>{
    console.log('http://localhost:8000');
})