const jwt=require("jsonwebtoken");

async function userAuth(req,res,next){
    try {
            const token=req.headers.authorization;
            const decoded=await jwt.verify(token,process.env.JWT_USER_PASS);
            req.userId=decoded._id;
            next();
        } catch (e) {
            res.json({
                msg:"error occured in userauth"
            })
            console.log(e);
        }
}

module.exports={
    userAuth:userAuth
}