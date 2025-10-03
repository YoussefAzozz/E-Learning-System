import courseModel from "../../DB/Models/Course.Model.js";
import AppError from "../errorHandling/AppError.js";
import catchError from "../errorHandling/ErrorHandling.js";


export const createCourse = catchError(async(req,res,next)=>{
    const course = await courseModel.create(req.body);
    return course ? res.json({message:"Done",course}) : res.json({message:"Course not added"});
});

export const getAllCourses = catchError(async(req,res,next)=>{
    const allCourses = await courseModel.find().populate({path:'sections',
        populate:{path:'lessons'}});
    return allCourses.length ? res.json({message:"Done",allCourses}) : next(new AppError("No Courses yet",404));
});