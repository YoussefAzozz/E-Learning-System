import { model, Schema, Types } from "mongoose";


const lessonSchema = new Schema({

    title:{
        type:String,
        required:true
    },
    videoUrl:{
        type:String,
        required:true
    },
    course:{
        type:Types.ObjectId , 
        ref:'Course'
    }

},{
    timestamps:true
});

lessonSchema.virtual("courses",{
    ref:"Course",
    localField:'_id',
    foreignField: 'lessons'
});

const lessonModel = model("Lesson",lessonSchema);

export default lessonModel;