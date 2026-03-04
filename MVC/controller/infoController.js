const fs=require('fs');
const path=require('path');
function allStudentsData(req,res)
{
    try {
        let storage=JSON.parse(fs.readFileSync(path.join(__dirname,'../student.json'),'utf-8'));
        storage=storage.map((s)=>{delete s.password; return s});
            return res.status(200).json({status:true,storage})
        
    } catch (error) {
            return res.status(500).json({status:false,message:'Server side error'})
        
    }
}
module.exports=allStudentsData;