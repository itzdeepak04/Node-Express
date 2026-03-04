const http=require('http');
const fs=require('fs');
const path=require('path');

const server=http.createServer((request,response)=>{

    const {url, method}=request;
    if(url=="/favicon.ico") return;
    // console.log("url=",url);
    // console.log("method=",method);
    if(method=='GET')
    {
        switch(url)
    {
        case '/':
        case '/home':(
            fs.readFile(path.join(__dirname,'pages/home.html'),'utf-8', (error, data)=>{
                error ? response.end("Page not loading something went wrong") : response.end(data);
            })
        );
        break;
        case '/about':(
            fs.readFile(path.join(__dirname,'pages/about.html'),'utf-8', (error, data)=>{
                error ? response.end("Page not loading something went wrong")  : response.end(data);
            })
        );
        break;
        case '/login':(
            fs.readFile(path.join(__dirname,'pages/login.html'),'utf-8', (error, data)=>{
                error ? response.end("Page not loading something went wrong")  : response.end(data);
            })
        );
        break;

        case '/style':(
            fs.readFile(path.join(__dirname,'pages/css/style.css'),'utf-8', (error, data)=>{
                error ? response.end("Page not loading something went wrong")  : response.end(data);
            })
        );
        break;

        case '/home/js':(
            fs.readFile(path.join(__dirname,'pages/js/home.js'),'utf-8', (error, data)=>{
                error ? response.end("Page not loading something went wrong")  : response.end(data);
            })
        );
        break;

        default :
         return response.end("<h1>Server not working</h1>")

    }
    }
    // const file=fs.readFileSync(path.join(__dirname,'pages/home.html'), 'utf-8');
    // response.write(file);
    // response.end();

})

server.listen(5001, 'localhost', ()=>{
    console.log("Server started at http://localhost:5001");
})