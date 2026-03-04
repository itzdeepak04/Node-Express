const express=require('express');
const app=express();
const path=require('path');
const fs=require('fs');

app.use(express.json());

function signupUser(user)
{
   return (request,response)=>{
    const val=request.body;
    let storage;
    fs.readFile(path.join(__dirname,user),'utf-8',(error,data)=>{
        if(error)
        {
            response.sendStatus(400)
        }
        else
        {
            storage=JSON.parse(data);
            console.log(storage);
        }
        storage.map((ele)=>{
            if(ele.email==val.email)
            {
                response.sendStatus(409);
            }
            else
            {
                storage.push(val);
                storage=fs.writeFile(path.join(__dirname,user),JSON.stringify(storage),(error)=>{
                    if(error)
                    {
                        response.sendStatus(500)
                    }
                    else
                    {
                        response.sendStatus(200);
                    }
                })
                
            }
        })
    })
}
}

function sendDetails(user)
{
    return (request,response)=>{
    storage=fs.readFileSync(path.join(__dirname,user),'utf-8');
    res=JSON.parse(storage);
    // console.log(res);
    console.log(request.params);
    val=res.find((ele)=>ele.id==request.params.id);
    // console.log(val);
    if(val)
    {
        response.json(val);
    }
    else
    {
        response.sendStatus(404);
    }
}
}

function updateUser(user)
{
   return (request,response)=>{
    let loginData=request.body;
    console.log(loginData);
    fs.readFile(path.join(__dirname,user),'utf-8',(error,data)=>{
        if(error)
        {
            response.sendStatus(400);
        }
        else
        {
            let storage=JSON.parse(data);
            console.log(storage);
            let update=storage.find((ele)=>ele.id==loginData.id)
            if(update)
            {
                if(update.password==loginData.password)
                {
                    update.password=loginData.newPassword;
                    fs.writeFile(path.join(__dirname,user),JSON.stringify(storage),(error)=>{
                        if(error)
                        {
                            response.sendStatus(500)
                        }
                        else
                        {
                            response.sendStatus(200);
                        }
                    })
                    response.sendStatus(200);
                }
                else
                {
                    response.sendStatus(401);
                }
            }
            else
            {
                response.sendStatus(401);
            }
        }
    })
}
}
function deleteUser(user)
{
   return (request,response)=>{
    let deleteData=request.body;
    fs.readFile(path.join(__dirname,user),'utf-8',(error,data)=>{
        if(error)
        {
            response.sendStatus(400);
        }
        else
        {
            let storage=JSON.parse(data);
            let deleteAcc=storage.find((ele)=>ele.id==request.params.id);
            if(deleteAcc)
            {
                if(deleteAcc.password==deleteData.password)
                {
                    storage=storage.filter((ele)=>ele.id !=request.params.id);
                    fs.writeFile(path.join(__dirname,user),JSON.stringify(storage),(error)=>{
                        if(error)
                        {
                            response.sendStatus(500);
                        }
                        else
                        {
                            response.sendStatus(200);
                        }
                    })
                }
                else
                {
                    response.sendStatus(401);
                }
            }
            else
            {
                response.sendStatus(401);
            }
        }
    })
}
}

//STUDENT PART
app.get('/api/student',(request,response)=>{

    response.status(200).sendFile(path.join(__dirname,'student.json'))

})

app.post('/api/student',signupUser('student.json'))

app.get('/api/student/:id',sendDetails('student.json'))

app.patch('/api/student',updateUser('student.json'))

app.delete('/api/student/:id',deleteUser('student.json'))


//TRAINER PART
app.get('/api/trainer',(request,response)=>{

    response.status(200).sendFile(path.join(__dirname,'trainer.json'))

})

app.post('/api/trainer',signupUser('trainer.json'))

app.get('/api/trainer/:id',sendDetails('trainer.json'))

app.patch('/api/trainer',updateUser('trainer.json'))

app.delete('/api/trainer/:id',deleteUser('trainer.json'))

app.listen(5000,'localhost',()=>{
    console.log('http://localhost:5000');
})