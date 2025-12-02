const jwt=require("jsonwebtoken");

async function adminauth(req,res,next){
    try {
        const token=req.headers.authorization;
        console.log(token)
        const decoded=await jwt.verify(token,process.env.JWT_ADMIN_PASS);
        console.log(decoded);
        req.adminId=decoded;
        next();
    } catch (e) {
        res.json({
            msg:"error occured in adminauth"
        })
        console.log(e);
    }
}

module.exports={
    adminAuth:adminauth
}