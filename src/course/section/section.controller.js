import courseModel from "../../../DB/Models/Course.Model.js";
import sectionModel from "../../../DB/Models/Section.Model.js";
import catchError from "../../errorHandling/ErrorHandling.js";



export const createSection = catchError(async(req,res,next)=>{

    const section = await sectionModel.create(req.body);
    req.course.sections.push(section._id);
    await req.course.save();
    return section ? res.json({message:"Done",section}) : next(new AppError("Section not created"));
});
