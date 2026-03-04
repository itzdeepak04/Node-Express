const http=require('http');
const fs=require('fs');
const path=require('path');
// const { json } = require('stream/consumers');
const server=http.createServer((req,res)=>{
    // console.log("client request come");
    // res.end("Hello");
    const {url,method}=req;
    function myfunc(m)
    {
        fs.readFile(path.join(__dirname,`${m}`),'utf-8' ,(error, data)=>{
                        error ? res.end("<h1> Something went wrong </h1>") : res.end(data);
                    })
    }
    if(url == "/favicon.ico") return;
    //   console.log("url =", url);
    // console.log("method =", method);
    if(method=='GET')
    {
        switch(url)
        {
            case '/':
            case '/home': (myfunc("Project/home.html"));
            break;

            case '/home/css': (myfunc("Project/css/style.css"));
            break;

            case '/home/js': (myfunc("Project/js/home.js"));
            break;

            case '/about': (myfunc("Project/html/about.html"));
            break;

            case '/signup': (myfunc("Project/html/signup.html"));
            break;

            case '/login': (myfunc("Project/html/login.html"));
            break;

            
            case '/delete': (myfunc("Project/html/delete.html"));
            break;

            case '/password': (myfunc("Project/html/password.html"));
            break;
            default:
                res.end("404 Page not found");
        }
    }
    else if(method =='POST')
    {
        switch(url)
        {
            case '/signupData':req.on('data',(userDetails)=>{
                let userData=JSON.parse(userDetails.toString());
                console.log(userData);
                let userStorage= JSON.parse(fs.readFileSync(path.join(__dirname,'user.json')));
                console.log(userStorage);
                let isUser=userStorage.find((ele)=>ele.email==userData.email);
                if(isUser)
                {
                   return res.end(JSON.stringify({message:"User with this email already Exist"}));
                }
                else
                {
                    userStorage.push(userData);
                    fs.writeFileSync(path.join(__dirname,'user.json'),JSON.stringify(userStorage));
                    res.end(JSON.stringify({message:"Data Stored Successfully"}));
                }
                // res.end(JSON.stringify({message:"The data received at backend Successfully"}));
            })
                break;

            case '/loginData':
                req.on('data',(loginDetails)=>{
                    const loginData=JSON.parse(loginDetails.toString());
                    fs.readFile(path.join(__dirname,'user.json'),'utf-8',(error,data)=>{
                        if(error)
                        {
                         return   res.end(JSON.stringify({message:"Server side error"}))
                        }
                        else
                        {
                            const loginStorage=JSON.parse(data);
                            let isUser=loginStorage.find((ele)=>ele.email==loginData.email);
                            if(!isUser)
                            {
                                return   res.end(JSON.stringify({message:"Invalid Email"}))
                            }
                            if(isUser.password !=loginData.password)
                                {
                                return   res.end(JSON.stringify({message:"Invalid Password"}))
                            }
                            return   res.end(JSON.stringify({message:"User logged in Successfully"}))

                        }
                    })
                })
                break;

            default :
            res.end(JSON.stringify({message:"Data not sent something went wrong "}));
        }
    }
    else if(method=='DELETE')
    {
        switch(url)
        {
            case '/deleteData':
                req.on('data',(detail)=>{
                    const delData=JSON.parse(detail.toString());
                    fs.readFile(path.join(__dirname,'user.json'),'utf-8',(error,data)=>{
                        if(error)
                        {
                          return  res.end(JSON.stringify({message:"Server side error"}))
                        }
                        else
                        {
                            let storage=JSON.parse(data);
                            const isUser=storage.find((ele)=>ele.email== delData.email);
                            if(!isUser)
                            {
                                 return  res.end(JSON.stringify({message:"Email not exist"}))
                            }
                             if(isUser.password != delData.password)
                            {
                                   return  res.end(JSON.stringify({message:"Invalid Password"}));
                            }
                            else
                            {
                                storage=storage.filter((ele)=>ele.email !=isUser.email);
                                fs.writeFile(path.join(__dirname,'user.json'),JSON.stringify(storage),(error)=>{
                                    if(error)
                                    {
                                         return  res.end(JSON.stringify({message:"Account not deleted due to server side problem"}));
                                    }
                                    else
                                    {
                                         return  res.end(JSON.stringify({message:"Account deleted successfully"}));
                                    }
                                })
                            }
                        }

                    })
                })
        }
    }

    else if(method=='PUT')
    {
        switch(url)
        {
            case '/changeData':
                req.on('data',(details)=>{
                    const user=JSON.parse(details.toString());
                    fs.readFile(path.join(__dirname,'user.json'),'utf-8',(error,data)=>{
                        if(error)
                        {
                            return res.end(JSON.stringify({message:"Server side error "}));
                        }
                        else
                        {
                            let userStorage=JSON.parse(data);
                            let isUser=userStorage.find((ele)=>ele.email==user.email);
                            if(!isUser)
                            {
                                return res.end(JSON.stringify({message:"User with this email doesn't exist"}));
                            }
                            if(isUser.password !=user.password)
                            {
                                return res.end(JSON.stringify({message:"Current password is not matching"}));
                            }
                            else{
                                isUser.password=user.newPassword;
                                fs.writeFile(path.join(__dirname,'user.json'),JSON.stringify(userStorage),(error)=>{
                                    if(error)
                                    {
                                        return res.end(JSON.stringify({message:"Password not Updated"}));
                                    }
                                    else
                                    {
                                        return res.end(JSON.stringify({message:"Password Updated Successfully"}));
                                    }
                                })
                            }
                        }
                    })
                })
        }
    }

})

server.listen('4000','localhost', ()=>{
    console.log("Server started http://localhost:4000");
})