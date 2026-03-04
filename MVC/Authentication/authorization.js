function authorization(req,res,next)
{
    try {
        const {role}=req.user;
        if(role!='Trainer')
        {
            return res.status(400).json({status:false,message:'Access Denied'})
        }
        else
        {
            next();
        }
    } catch (error) {
            return res.status(500).json({status:false,message:'Server side error'})
        
    }

}
module.exports=authorization;