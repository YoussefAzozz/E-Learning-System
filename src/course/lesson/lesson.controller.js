import courseModel from "../../../DB/Models/Course.Model.js";
import lessonModel from "../../../DB/Models/Lesson.Model.js";
import AppError from "../../errorHandling/AppError.js";
import catchError from "../../errorHandling/ErrorHandling.js";



export const createlesson = catchError(async(req,res,next)=>{
    const lesson = await lessonModel.create(req.body);
    req.course.lessons.push(lesson._id);
    await req.course.save();
    return lesson ? res.json({message:"Done",lesson}) : next(new AppError("Lesson not created"));
});