const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const ObjectId=mongoose.Schema.ObjectId;


const userSchema=new Schema({
    email:String,
    password:String,
    firstName:String,
    lastName:String
})

const adminSchema=new Schema({
     email:String,
    password:String,
    firstName:String,
    lastName:String
})

const courseSchema=new Schema({
    tittle:String,
    description:String,
    imageUrl:String,
    price:Number,
    creatorId:ObjectId
})

const purchaseSchema=new Schema({
    userId:{type:mongoose.Types.ObjectId,ref:"user"},
    courseId:{type:mongoose.Types.ObjectId,ref:"course"},
})

const userModel=mongoose.model("user",userSchema);
const courseModel=mongoose.model("course",courseSchema);
const adminModel=mongoose.model("admin",adminSchema);
const purchaseModel=mongoose.model("purchase",purchaseSchema);

module.exports={
    userModel,
    courseModel,
    adminModel,
    purchaseModel
}
