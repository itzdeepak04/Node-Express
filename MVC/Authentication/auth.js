
const jwt=require('jsonwebtoken');
function auth(req,res,next)
{
    // console.log(req.headers['authorization']);
    const authorization=req.headers['authorization'];
    if(!authorization)
    {
        return res.status(400).json({status:false,message:'Access token is not there'})
    }
    const token=authorization.split(' ')[1];
    // console.log(token);
    try {
        const payload=jwt.verify(token,'Deep123');
            req.user=payload;
            next();
    } catch (error) {
        return res.status(401).json({status:false,message:'Invalid token or expired'})
    }
}

module.exports=auth;