const {Router}=require("express");
const courseRouter=Router();
const jwt=require("jsonwebtoken");
const {  courseModel,purchaseModel } = require("../db/db.js");
const {userAuth}=require("../middlewares/user.js");


//
//  purchase a course,
courseRouter.post("/purchase",userAuth,async(req,res)=>{
   try {
   const userId=req.userId;
   const courseId=req.body.courseId;
   const purchasedCourse=await purchaseModel.create({
      userId:userId,
      courseId:courseId
   })

   res.json({
      msg:"you have successfully bought the course",
      purchasedCourse
   })
   } catch (error) {
     res.json("error in purchasing course");
     console.log(error);
   }
})

courseRouter.get("/preview",async(req,res)=>{
    try {
        const allcourses=await courseModel.find({});
        res.json({
            allcourses:allcourses
        })
    } catch (e) {
        res.json({
            msg:"Error while getting allcourses"
        })
        console.log(e);
    }
})

module.exports={
    courseRouter:courseRouter
}