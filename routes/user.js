const {Router}=require("express");
const userRouter=Router();
const jwt=require("jsonwebtoken");
const { userModel,purchaseModel } = require("../db/db.js");
const JWT_SECRET="dchdwbcjh";
const {userAuth}=require("../middlewares/user.js");


//bodyparser
//userRouter.use(express.json());

//Add route skeleton for user signup,
userRouter.post("/signup",async(req,res)=>{
    const {email,password,firstName,lastName}=req.body;

try {
    //bcrypt the password

//store info to db
 await userModel.create({
    email,
    password,
    firstName,
    lastName
 })

 res.json({
    msg:"User Created Successfully"
 })

} catch (error) {
 res.json({
    msg:"Error occured in signin route"
 })   
 console.log(error);
}

})

//  signin,
userRouter.post("/signin",async(req,res)=>{
   try {
      const {email}=req.body;
   //search user in db
   const user=await userModel.findOne({
      email
   })

   //compare hashed password and user provided password
   //create token
   const token=jwt.sign(user._id.toJSON(),process.env.JWT_USER_PASS);
   res.json({
      token
   })
   } catch (e) {
      res.json({
         msg:"Error occured in signin route"
      })
      console.log(e);
   }
})

//  sees the purchased courses 
userRouter.get("/purschasedCourses",userAuth,async(req,res)=>{
   try {
      const userId=req.userId;
      const purchasedCourses=await purchaseModel.find({
      userId:userId
   })
   res.json({
      purchasedCourses
   })
   } catch (error) {
     res.json({
      error:"error occured in purchasedCourses route"
     }) 
     console.log(error);
   }
})

module.exports={
    userRouter:userRouter
}