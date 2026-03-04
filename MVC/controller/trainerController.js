
const fs=require('fs');
const path=require('path');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
async function trainerSignup(req,res)
{
    try{
        if(req.body===undefined)
        return res.status(400).json({status:false,message:"No input values are there"})
    const {name,email,password,code}=req.body;
    if(!name || !code || !email || !password)
    {
        return res.status(400).json({status:false,message:"All input fields are mandatory"});
    }
    else
    {
        const storage=JSON.parse(fs.readFileSync(path.join(__dirname,'../trainer.json'),'utf-8'));
        const isTrainer=storage.find((trainer)=>trainer.email===email);
        if(isTrainer)
        {
            return res.status(400).json({status:false,message:"Email already exist"})
        }
        if(code !=='Deep@123')
        {
            return res.status(406).json({status:false,message:"Invalid Code"})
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
                    delete req.body.code;
                    const encryptPassword= await bcrypt.hash(password,10);
                    console.log(encryptPassword);
                    storage.push({...req.body,password:encryptPassword});
                    fs.writeFileSync(path.join(__dirname,'../trainer.json'),JSON.stringify(storage));
                    return res.status(201).json({status:true,message:"Trainer Account created successfully"})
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

async function trainerLogin(req,res){
    try {
        if(req.body===undefined)
    {
        return res.status(400).json({status:false,message:"Provide input values"});
    }
    const {email,password}=req.body;
    if(!email || !password)
    {
        return res.status(400).json({status:false,message:"All details are mandatory"});
    }
    else
    {
        const storage=JSON.parse(fs.readFileSync(path.join(__dirname,'../trainer.json'),'utf-8'));
        // console.log(storage);
        const isTrainer=storage.find((trainer)=>trainer.email===email);
        if(!isTrainer)
        {
            return res.status(401).json({status:false,message:"Invalid Email"});
        }
        else
        {
            const decryptPass=await bcrypt.compare(password,isTrainer.password);
            if(!decryptPass)
            {
                return res.status(401).json({status:false,message:"Invalid Password"});
            }
            else
            {
                const payload={email:isTrainer.email,role:'Trainer'};
                const token=jwt.sign(payload,'Deep123',{expiresIn:"5m"});
                return res.status(200).json({status:true,message:"Login Successful",token});
            }
        }
    }
    } catch (error) {

        return res.status(500).json({status:false,message:"Server Side Error"});
    }
}

function trainerDetails(req,res){
    const {email}=req.user;
    try {
        const storage=JSON.parse(fs.readFileSync(path.join(__dirname,'../trainer.json'),'utf-8'));
        const studentData=JSON.parse(fs.readFileSync(path.join(__dirname,'../student.json'),'utf-8'));
        const isTrainer=storage.find((t)=>t.email===email);
        if(!isTrainer)
        {
            return res.status(400).json({status:false,message:"Account is deleted or not available"});
        }
        else
        {
            return res.status(200).json({status:true,isTrainer,studentData:studentData});
        }
    } catch (error) {
        return res.status(500).json({status:false,message:"Server side Error"});
    }
}

async function trainerCreateAcc(req,res){
    try {
        const {email}=req.params;
    // if(req.params)
    if(!email)
    {
            return res.status(400).json({status:false,message:"No email is provided"});
    }
    else
    {
        let storage=JSON.parse(fs.readFileSync(path.join(__dirname,'../student.json'),'utf-8'));
        const isStudent=storage.find((s)=>s.email===email);
        if(isStudent)
        {
            return res.status(409).json({status:false,message:"Student with this email already exist"});
        }
        else
        {
            const encryptPass=await bcrypt.hash(email,10);
            storage.push({email,name:email.split('@')[0], password:encryptPass});
            fs.writeFileSync(path.join(__dirname,'../student.json'),JSON.stringify(storage));
            return res.status(200).json({status:false,message:"Account created successfully",info:"Password is same as the email",created:`Created by ${req.user.email.split('@')[0].toUpperCase()}`});
        }
    }
    } catch (error) {
            return res.status(500).json({status:false,message:"Server side error"});
    }
}
module.exports={trainerSignup ,trainerLogin,trainerDetails,trainerCreateAcc};