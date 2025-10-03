import { model, Schema, Types } from "mongoose";


const sectionShema = new Schema({

    title:{
        type:String,
        required:true
    },
    order:{
        type:String
    },
    lessons:[{type:Types.ObjectId , ref:"Lesson"}],
    course:{
        type:Types.ObjectId,
        ref:"Course"
    }
},{
    timestamps:true
});


sectionShema.virtual("courses",{
    ref:"Course",
    localField:'_id',
    foreignField: 'sections'
});

const sectionModel = model("Section",sectionShema);

export default sectionModel;