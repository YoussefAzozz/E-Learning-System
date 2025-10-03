import { model, Schema, Types } from "mongoose";
import bcrypt from "bcryptjs";
import CryptoJS from "crypto-js";

const userSchema = new Schema({

    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:[true,'Email is required']
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        default:'student',
        enum:['student','instructor','admin'],
        required:true
    },
    phone:{
        type:String
    },
    profilePicture:{
        secure_url:String , public_id:String
    },
    confirmEmail:{
        type:Boolean,
        default:false
    },
    age:{
        type:Number
    },
    gender:{
        type:String,
        default:'male',
        enum:['male','female']
    },
    provider:{
        type:String,
        default:'system',
        enum:['system','google']
    },
    forgetPassCode:{
        type:String,
        default: null
    },
    changePasswordDate:{
        type:Date,
        default: null
    },
    enrolledCourses:[{type:Types.ObjectId , ref:"Course"}]
},{timestamps:true});


userSchema.virtual("courses",{
    ref:"Course",
    localField:'_id',
    foreignField: 'students'
});

userSchema.virtual("carts", {
    ref: "Cart",
    localField: "_id",
    foreignField: "user",
});

// userSchema.set('toJSON', {
//     virtuals: true,
//     transform: function (doc, ret) {
//       if (ret.phone && process.env.SECRET_KEY) {
//         const bytes = CryptoJS.AES.decrypt(ret.phone, process.env.SECRET_KEY);
//         ret.phone = bytes.toString(CryptoJS.enc.Utf8);
//       }
//       if (ret.role && process.env.SECRET_KEY) {
//         const bytesRole = CryptoJS.AES.decrypt(ret.role, process.env.SECRET_KEY);
//         ret.role = bytesRole.toString(CryptoJS.enc.Utf8);
//       }
//       return ret;
//     },
// });
  
  

userSchema.set('toObject', { virtuals: true });
userSchema.set('toJSON', { virtuals: true });

userSchema.pre("save",function (next) {
    
    if (!bcrypt.getRounds(this.password)) {
        this.password = bcrypt.hashSync(this.password,parseInt(process.env.SALT_ROUND));
        this.firstName = this.firstName.charAt(0).toUpperCase()+this.firstName.slice(1);
        this.lastName = this.lastName.charAt(0).toUpperCase()+this.lastName.slice(1);
    }
    this.phone = CryptoJS.AES.encrypt(this.phone, process.env.SECRET_KEY).toString();
    this.role = CryptoJS.AES.encrypt(this.role, process.env.SECRET_KEY).toString();
    next();
});


userSchema.post("find", function (docs) {
    if (Array.isArray(docs)) {
      docs.forEach( doc => {
        if (doc.phone && process.env.SECRET_KEY) {
          let bytes = CryptoJS.AES.decrypt(doc.phone, process.env.SECRET_KEY);
          doc.phone = bytes.toString(CryptoJS.enc.Utf8);
        }
      }); 
    }    
});


userSchema.post("findOne",{document:false , query:true} ,function (doc) {
    if (doc) {
        let bytes = CryptoJS.AES.decrypt(doc.phone, process.env.SECRET_KEY);
        doc.phone = bytes.toString(CryptoJS.enc.Utf8);
        let bytesRole = CryptoJS.AES.decrypt(doc.role, process.env.SECRET_KEY);
        doc.role = bytesRole.toString(CryptoJS.enc.Utf8);
    }
});


const userModel = model('User',userSchema);

export default userModel;