function homeFunc(req,res){
    return res.json({message:"Home Page"})
}

function aboutFunc(req,res){
    return res.json({message:"About Page"})
}

module.exports={homeFunc,aboutFunc};