import { model, Schema, Types } from "mongoose";



const courseSchema = new Schema({

    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    category:{
        type: String,
        enum: ['Programming','Marketing','Engineering'],
        required:true
    },
    level:{
        type:String,
        enum:['Beginner','Intermediate','Advanced']
    },
    createdBy:{
        type:Types.ObjectId,
        ref: 'User',
        required:true
    },
    sections:[{type:Types.ObjectId , ref:'Section'}],
    students:[{type:Types.ObjectId , ref:'User'}]
},{
    timestamps:true
});


courseSchema.virtual("users",{
    ref:"User",
    localField:'_id',
    foreignField: 'enrolledCourses'
});

const courseModel = model("Course",courseSchema);

export default courseModel;