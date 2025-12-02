const {Router}=require("express");
const adminRouter=Router();
const jwt=require("jsonwebtoken");
const { adminModel, courseModel } = require("../db/db.js");

const {adminAuth}=require("../middlewares/admin.js");

adminRouter.post("/signup",async(req,res)=>{
          const {email,password,firstName,lastName}=req.body;
        
        try {
            //bcrypt the password
        
        //store info to db
         await adminModel.create({
            email,
            password,
            firstName,
            lastName
         })
        
         res.json({
            msg:"Admin Signup Successfully"
         })
        
        } catch (error) {
         res.json({
            msg:"Error occured in signin route"
         })   
         console.log(error);
        }
})

adminRouter.post("/signin",async(req,res)=>{
   try {
      const {email}=req.body;
   //search user in db
   const admin=await adminModel.findOne({
      email
   })

   //compare hashed password and user provided password
   //create token
   if(admin){
        const token=await jwt.sign(admin._id.toJSON(),process.env.JWT_ADMIN_PASS);
        res.json({
            token
        })
   }
   } catch (e) {
      res.json({
         msg:"Error occured in signin route"
      })
      console.log(e);
   }
})

adminRouter.post("/create",adminAuth,async(req,res)=>{
    try {
    const adminId=req.adminId;
    const {title,description,imageUrl,price}=req.body;

    const respoance=await courseModel.create({
        title,
        description,
        imageUrl,
        price,
        creatorId:adminId
    })

    res.json({
        respoance
    })
    
    } catch (e) {
        res.json({
            msg:"error ocurred in course createRoute"
        })
        console.log(e);
    }
})

adminRouter.put("/update",adminAuth,async(req,res)=>{
    try {
    const adminId=req.adminId;
    const {title,description,imageUrl,price,courseId}=req.body;
    const updatedCourse=await courseModel.updateOne({
        creatorId:adminId,
        _id:courseId
    },{
        title,
        description,
        imageUrl,
        price,
    },{new:true});
    console.log(updatedCourse);
    if(!updatedCourse){
        res.status(401).json("course not found");
    }
    res.json({
        updatedCourse
    })
    } catch (e) {
        res.json({
            msg:"errorin update course route"
        })
        console.log(e);
    }
})

adminRouter.delete("/delete",adminAuth,async(req,res)=>{
    try {
    const id=req.adminId;
    const deletedCourse=await courseModel.deleteOne({
        _id:id
    })
    res.json({
        deleted_course:deletedCourse
    })
    } catch (e) {
        res.json({
            msg:"errror in delete course route"
        })
    console.log(e)
    }
})

module.exports={
    adminRouter:adminRouter
}
