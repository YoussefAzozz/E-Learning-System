import userModel from "../../DB/Models/User.Model.js";
import { htmlCode } from "../emails/HTMLConfirmationEmail.js";
import { sendEmail } from "../emails/nodemailerSendEmail.js";
import AppError from "../errorHandling/AppError.js";
import catchError from "../errorHandling/ErrorHandling.js";
import cloudinary from "../multer/Cloudinary.js";
import CryptoJS from "crypto-js";
import jwt from "jsonwebtoken";


export const getAllUsers = catchError(async(req,res,next)=>{
    const users = await userModel.find().populate('courses');
    return users.length ? res.json({message:"Done",users}) : res.json({message:"No Users yet"});
});


export const profileImage = catchError(async(req,res,next)=>{

    const {secure_url , public_id} = await cloudinary.uploader.upload(req.file.path, {folder:`e_learning/user/${req.user.id}/profile`});
    const user = await userModel.findByIdAndUpdate({_id:req.user.id},
        {profilePicture:{secure_url , public_id}}
        ,{new:true});

    return res.json({message:"Done",user});   
});


export const deleteUser = catchError(async(req,res,next)=>{

    if (req.user.role != "admin") {
        return next(new AppError("UnAuthirzed User to delete",403));
    }
    const {userId} = req.params;
    const user = await userModel.findByIdAndDelete({_id:userId});
    return user ? res.json({message:"Done",user}) : next(new AppError("User is not deleted"),500);

});


export const updateUser = catchError(async(req,res,next)=>{

    let userToken = '';
    if (req.body?.phone) {
        const ciphertextPhone = CryptoJS.AES.encrypt(req.body.phone, process.env.SECRET_KEY).toString();
        req.body.phone = ciphertextPhone; 
    }
    if (req.body?.userName) {
         userToken = jwt.sign(
                {userName:req.body.userName , id:req.user._id},
                process.env.TOKEN_SIGNATURE, {expiresIn:'1d'}
            );
    }

    const updatedUser = await userModel.findByIdAndUpdate({_id:req.user._id},req.body,{new:true});

    const updatedToken = userToken || req.token;
    
    if (req.body?.email) 
        sendEmail({email:req.body.email ,userToken:updatedToken , subject:"Confirmation Email" , htmlCode});
    
    return updatedUser ? res.json({message:"Done",updatedUser,updatedToken}) : res.json({message:"Not Updated"});
});