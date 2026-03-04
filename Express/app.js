const express=require('express');
const fs=require('fs');
// const { request } = require('http');
const path=require('path');
const app=express();

function endPath(val)
{
   return (request,response)=>{
        fs.readFile(path.join(__dirname,val),'utf-8',(error,file)=>{
            error ? response.end("Server side error") : response.end(file);
        })
    }
}
//HTML
app.get('/',endPath("home.html"));
app.get('/about',endPath("pages/about.html"));
app.get('/signup',endPath("pages/signup.html"));
app.get('/login',endPath("pages/login.html"));
app.get('/delete',endPath("pages/delete.html"));
app.get('/password',endPath("pages/password.html"));

//STYLE
// app.get('/style',endPath("bootstrap-5.3.6-dist/css/bootstrap.min.css"));

//POST
app.post('/signupData',(request,response)=>{
    request.on('data',(details)=>{
        const user=JSON.parse(details.toString());
        if(!user.email || !user.name || !user.dob || !user.password)
        {
            return response.end(JSON.stringify({message:'All the details are mandatory'}));
        }
        else
        {
             fs.readFile(path.join(__dirname,'user.json'),'utf-8',(error,data)=>{
            if(error)
            {
                return response.end(JSON.stringify({message:'server side error'}));
            }
            else
            {
                const userStorage=JSON.parse(data);
                const isUser=userStorage.find((ele)=>ele.email==user.email);
                if(isUser)
                {
                    return response.end(JSON.stringify({message:'User with this email already exist'}));
                }
                else
                {
                    userStorage.push(user);
                    fs.writeFile(path.join(__dirname,'user.json'),JSON.stringify(userStorage),(error)=>{
                        if(error)
                        {
                            return response.end(JSON.stringify({message:'Failed to login something went wrong'}));
                        }
                        else
                        {
                            return response.end(JSON.stringify({message:'Signup successfully'}));
                        }
                    })
                }
            }
        })
        }
    })
})

app.post('/loginData',(request,response)=>{
    request.on('data',(details)=>{
        const user=JSON.parse(details.toString());
        if(!user.email || !user.password)
        {
            return response.end(JSON.stringify({message:'All the fields are mandatory'}));
        }
        fs.readFile(path.join(__dirname,'user.json'),'utf-8',(error,data)=>{
            if(error)
            {
                return response.end(JSON.stringify({message:'Server side error'}));
            }
            else
            {
                const userStorage=JSON.parse(data);
                const isUser=userStorage.find((ele)=>ele.email==user.email);
                    !isUser ?
                    response.end(JSON.stringify({message:'Invalid Email'})) :
                    isUser.password !=user.password ?
                    response.end(JSON.stringify({message:'Invalid Password'})) :
                    response.end(JSON.stringify({message:`Hii ${isUser.name} you are logged in successfully`}))
            }
        })
    })
})


app.delete('/deleteData',(request,response)=>{
    request.on('data',(details)=>{
        const user=JSON.parse(details.toString());
        if(!user.email || !user.password)
        {
            return response.end(JSON.stringify({message:'All the fields are mandatory'}));
        }
        fs.readFile(path.join(__dirname,'user.json'),'utf-8',(error,data)=>{
            if(error)
            {
                response.end(JSON.stringify({message:'Server side Error'}));
            }
            else
            {
                let userStorage=JSON.parse(data);
                const isUser=userStorage.find(ele=>ele.email==user.email);
                if(!isUser)
                {
                    response.end(JSON.stringify({message:'User with this Email does not exist'}));
                }
                else if(isUser.password!=user.password)
                {
                    response.end(JSON.stringify({message:'Current password not matching'}));
                }
                else
                {
                    userStorage=userStorage.filter(ele=>ele.email !=user.email);
                    fs.writeFile(path.join(__dirname,'user.json'), JSON.stringify(userStorage),(error)=>{
                        error ? response.end(JSON.stringify({message:'Account not deleted something went wrong'})):
                            response.end(JSON.stringify({message:'Account Deleted Successfully'}));
                    })
                }
            }
        })
    })
})


app.put('/changeData',(request,response)=>{
    request.on('data',(details)=>{
        const user=JSON.parse(details.toString());
        if(!user.email || !user.password)
        {
            return response.end(JSON.stringify({message:'All the fields are mandatory'}));
        }
        fs.readFile(path.join(__dirname,'user.json'),'utf-8',(error,data)=>{
            if(error)
            {
                response.end(JSON.stringify({message:'Server side error'}));
            }
            else
            {
                let userStorage=JSON.parse(data);
                const isUser=userStorage.find(ele=>ele.email==user.email);
                if(!isUser)
                {
                    response.end(JSON.stringify({message:'User with this email does not exist'}));
                }
                else if(isUser.password !=user.password)
                {
                    response.end(JSON.stringify({message:'Current password is not matching'}));
                }
                else
                {
                    isUser.password=user.newPassword;
                    fs.writeFile(path.join(__dirname,'user.json'),JSON.stringify(userStorage),(error)=>{
                        error ? response.end(JSON.stringify({message:'Account not deleted something went wrong'})):
                                response.end(JSON.stringify({message:'Account deleted Successfully'}));
                    })
                }

            }
        })
    })
})

app.listen(2808,'localhost',()=>{
    console.log('Server Started at http://localhost:2808')
})