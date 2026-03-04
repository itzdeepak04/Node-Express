const http=require('http');
const fs=require('fs');
const path=require('path');
const server=http.createServer((request,response)=>{
    const {url,method}=request;

    function pathfunc(pathval)
    {
        fs.readFile(path.join(__dirname,pathval),'utf-8',(error,file)=>{
               error ?  response.end('<h1>Something went wrong try again</h1>') : response.end(file);
            })
    }
    if(url=="/favicon.ico") return;
    if(method=='GET')
    {
        switch(url)
        {
            //HOME
            case "/":
            case "/home": pathfunc('pages/home.html');
            break;

            case '/style':pathfunc('bootstrap-5.3.6-dist/css/bootstrap.min.css');
            break;

            //ABOUT
            case "/about": pathfunc('pages/html/about.html');
            break;

            //SIGNUP
            case "/signup": pathfunc('pages/html/signup.html');
            break;

            //LOGIN
            case "/login": pathfunc('pages/html/login.html');
            break;

            default: pathfunc('pages/html/notfound.html');
        }
    }
    else if(method=='POST')
    {
        switch(url)
        {
            case '/signupdata':
                request.on('data',(details)=>{
                    const userDetails=JSON.parse(details.toString());
                    if(!userDetails.name || !userDetails.email || !userDetails.dob || !userDetails.password)
                    {
                        return response.end(JSON.stringify({message:"All the fields are mandatory"}));
                    }
                    else
                    {
                        fs.readFile(path.join(__dirname,'user.json'), 'utf-8', (error, data)=>{
                        if(error)
                        {
                            return response.end(JSON.stringify({message:"Something went wrong"}));
                        }
                        else
                        {
                            let userStorage=JSON.parse(data);
                            const isUser=userStorage.find((ele)=>ele.email==userDetails.email);
                            if(isUser)
                            {
                                return response.end(JSON.stringify({message:"Email already Exist"}));
                            }
                            else
                            {
                                userStorage.push(userDetails);
                            fs.writeFile(path.join(__dirname,'user.json'),JSON.stringify(userStorage),(error)=>{
                                if(error)
                                {
                                    return response.end(JSON.stringify({message:"Data not stored something went wrong"}));
                                }
                                else
                                {
                                    return response.end(JSON.stringify({message:"Data stored Successfully"}));
                                }
                            })
                            }
                        }
                    })
                    }
                })
                // response.end(JSON.stringify({message:"Form submitted Successfully"}));
            break;


            case '/loginData':
                request.on('data',(details)=>{
                    const loginData=JSON.parse(details);
                    fs.readFile(path.join(__dirname,'user.json'),'utf-8',(error,data)=>{
                        if(error)
                        {
                            return response.end(JSON.stringify({message:"Server Side error"}));
                        }
                        else
                        {
                            const userStorage=JSON.parse(data);
                            const isUser=userStorage.find((ele)=>ele.email==loginData.email);
                            if(!isUser)
                            {
                                return response.end(JSON.stringify({message:"Invalid Email"}));
                            }
                            if(isUser.password !=loginData.password)
                            {
                                return response.end(JSON.stringify({message:"Invalid Password"}));
                            }
                            else
                            {
                                return response.end(JSON.stringify({message:`Hii ${isUser.name} you are logged in Successfully`}));
                            }
                        }
                    })
                })
                break;

            default: response.end(JSON.stringify({message:"Failed to send the data to server"}));
        }
    }
});

server.listen('8000','localhost', ()=>{
    console.log("Server started at http://localhost:8000")
})