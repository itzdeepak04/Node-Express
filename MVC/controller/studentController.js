
const fs=require('fs');
const path=require('path');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
async function studentSignup(req,res)
{
    try{
        if(req.body===undefined)
        return res.status(400).json({status:false,message:"No input values are there"})
    const {name,age,email,password}=req.body;
    if(!name || !age || !email || !password)
    {
        return res.status(400).json({status:false,message:"All input fields are mandatory"});
    }
    else
    {
        const storage=JSON.parse(fs.readFileSync(path.join(__dirname,'../student.json'),'utf-8'));
        const isUser=storage.find((stud)=>stud.email===email);
        if(isUser)
        {
            return res.status(400).json({status:false,message:"Email already exist"})
        }
        else
        {
            if(password)
            {
                let plength=false;
                let ucount=false;
                let lcount=false;
                let ncount=false;
                let sp=0;
                let specialcount=false;
                if(password.length>8)
                {
                    plength=true;
                }
                else
                {
                    plength=false;
                }
                for(let ele of password)
                {
                    if(ele>='A' && ele<='Z')
                    {
                        ucount=true;
                    }
                    else if(ele>='a' && ele<='z')
                    {
                        lcount=true;
                    }
                    else if(ele>='0' && ele<='9')
                    {
                        ncount=true;
                    }
                    else
                    {
                        specialcount=true;
                    }
                }
                if(plength && ucount && lcount && ncount && specialcount)
                {

                    const encryptPassword= await bcrypt.hash(password,10);
                    console.log(encryptPassword);
                    storage.push({...req.body,password:encryptPassword});
                    fs.writeFileSync(path.join(__dirname,'../student.json'),JSON.stringify(storage));
                    return res.status(201).json({status:true,message:"Student created successfully"})
             }
            
             else
                {
                    return res.status(400).json({status:false,message:"Password is too weak"})

                }
            }
        }
    }
    }
    catch(error)
    {
        return res.status(500).json({status:false,message:"Server side Error", error})
    }
}

async function studentLogin(req,res){
   try {
     if(req.body===undefined)
    {
        return res.status(400).json({status:false,message:"Provide Input values"})
    }
    const {email,password}=req.body;
    if(!email || !password)
    {
        return res.status(400).json({status:false,message:"All details are mandatory"})
    }
    else
    {
        const storage=JSON.parse(fs.readFileSync(path.join(__dirname,'../student.json'),'utf-8'));
        const isStudent=storage.find((stud)=>stud.email===email);
        if(!isStudent)
        {
            return res.status(401).json({status:false,message:"Invalid Email"});
        }
        else
        {
            const decryptPass=await bcrypt.compare(password,isStudent.password);
            if(!decryptPass)
            {
                return res.status(401).json({status:false,message:"Invalid Password"});
            }
            else
            {
                const payload={email:isStudent.email,role:'Student'};
                const token=jwt.sign(payload,'Deep123',{expiresIn:'1h'});
                return res.status(200).json({status:true,message:"Login Successful",token});
            }
        }
    }
   } catch (error) {
    return res.status(500).json({status:false,message:"Server side Error"});
   }
}


function studentDetails(req,res)
{
    // console.log(req.user);
    const {email}=req.user;
    try {
        const storage=JSON.parse(fs.readFileSync(path.join(__dirname,'../student.json'),'utf-8'));
    const isStudent=storage.find((s)=>s.email===email);
    if(!isStudent)
    {
        return res.status(400).json({status:false,message:"Account is deleted or not available"})
    }
    else
    {
        delete isStudent.password;
        return res.status(200).json({status:false,isStudent})
    }
    } catch (error) {
        return res.status(500).json({status:false,message:"Server side Error"})
    }
}

function studentDelete(req,res){
    const {email}=req.user;
    try {
        let storage=JSON.parse(fs.readFileSync(path.join(__dirname,'../student.json'),'utf-8'));
        storage=storage.filter((s)=>s.email !==email);
        fs.writeFileSync(path.join(__dirname,'../student.json'),JSON.stringify(storage));
        return res.sendStatus(204);
    } catch (error) {
        return res.status(500).json({status:false,message:"Server side error"});
    }
}

async function updateSudentPassword(req,res){
     if(req.body===undefined)
        {
            return res.status(400).json({status:false,message:'Provide input values'});
        }
    try {
        const {email}=req.user;
        const {password,newPassword}=req.body;
        if(!password || !newPassword)
        {
            return res.status(400).json({status:false,message:'All details are mandatory'});
        }
        else
        {
            const storage=JSON.parse(fs.readFileSync(path.join(__dirname,'../student.json'),'utf-8'));
            const isStudent=storage.find((s)=>s.email===email);
            if(!isStudent)
            {
            return res.status(400).json({status:false,message:'Account is deleted'});

            }
            else
            {
                const isMatching=await bcrypt.compare(password,isStudent.password);
                if(!isMatching)
                {
                    return res.status(400).json({status:false,message:'Provide password is not matching with current password'});
                }
                else
                {
                    const updatedPassword=await bcrypt.hash(newPassword,10);
                    isStudent.password=updatedPassword;
                    fs.writeFileSync(path.join(__dirname,'../student.json'),JSON.stringify(storage));
                    return res.status(200).json({status:true,message:'Password updated successfully'});
                }
            }
        }
    } catch (error) {
            return res.status(500).json({status:false,message:'Server side error'});
    }
}
module.exports={studentSignup, studentLogin,studentDetails,studentDelete,updateSudentPassword};