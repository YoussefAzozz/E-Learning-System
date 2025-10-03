import courseModel from "../../DB/Models/Course.Model.js";
import AppError from "../errorHandling/AppError.js";
import catchError from "../errorHandling/ErrorHandling.js";



export const adminOrInstructorRole = catchError(async(req,res,next)=>{
    
    if (req.user.role != "admin" && req.user.role != "instructor")
        return next(new AppError("UnAuthorized to access",403));
    
    return next();
});


export const adminRole = catchError(async(req,res,next)=>{

    if (req.user.role != "admin")
        return next(new AppError("UnAuthorized to access",403));

    
    return next();
});

export const getCourse = catchError(async(req,res,next)=>{

    const course = await courseModel.findById({_id:req.body.course});

    if (!course) {
        return next(new AppError("Course is not found",404));
    }
    req.course = course;
    next();
});