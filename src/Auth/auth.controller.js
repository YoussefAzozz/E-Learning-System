import userModel from "../../DB/Models/User.Model.js"
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { htmlCode } from "../emails/HTMLConfirmationEmail.js";
import { sendEmail, sendResetCode } from "../emails/nodemailerSendEmail.js";
import catchError from "../errorHandling/ErrorHandling.js";
import { customAlphabet } from "nanoid";
import AppError from "../errorHandling/AppError.js";
import { resetPasswordHtml } from "../emails/HTMLResetCode.js";
import {OAuth2Client} from 'google-auth-library';


export const signup = catchError(async(req,res,next)=>{

    const checkUser = await userModel.findOne({email:req.body.email});
    if (checkUser) {
        return res.json({message:"User already exists"});
    }

    const user = await userModel.create(req.body);

    const userToken = jwt.sign(
        {userName:user.userName , id:user._id},
        process.env.TOKEN_SIGNATURE, {expiresIn:'1d'}
    );

    sendEmail({email:req.body.email ,userToken , subject:"Confirmation Email" , htmlCode});


    return user ? res.json({message:"Done",user,userToken}) : res.json({message:"User not added",user});
});

export const login = catchError(async (req,res,next)=>{

    const loggedInUser = await userModel.findOne({email:req.body.email});
    
    if (!loggedInUser || !bcrypt.compareSync(req.body.password , loggedInUser.password)) 
        return res.json({message:"In-Valid Email or Password"});
    
    const token = jwt.sign(
        {userName:loggedInUser.userName , id:loggedInUser._id},
        process.env.TOKEN_SIGNATURE, {expiresIn:'1d'}
    );

    return res.json({message:"Done",token});

});


export const verifyEmail = catchError(async(req,res,next)=>{
    const {userToken} = req.params;
    const userDecode = jwt.verify(userToken,process.env.TOKEN_SIGNATURE);
    const user = await userModel.findByIdAndUpdate({_id:userDecode.id},{confirmEmail:true},{new:true});
    return user ? res.json({message:"Done",user}) : res.json({message:"User is not updated"});
});

export const sendCode = catchError(async(req,res,next)=>{

    const {email} = req.body;
    const randomCode = customAlphabet("123456789",4);

    const user = await userModel.findOneAndUpdate({email},{forgetPassCode:randomCode()},{new:true});

    if (!user) {
        return next(new AppError("User not registered",403));
    }

    sendResetCode({email , userToken: req.token , resetPasswordHtml ,subject:"Reset Password Code" , forgetPassCode:user.forgetPassCode});

    return res.json({message:"Done",user});

});



export const changePassword = catchError(async(req,res,next)=>{

    const {email , password , forgetPassCode} = req.body;
    const user = await userModel.findOne({email});
    if (!user)
        return next(new AppError("Not Registered Account",400));
    
    if (user.forgetPassCode != forgetPassCode)
        return next(new AppError("In-Valid Reset Password"));    
    
    user.password = password;
    user.forgetPassCode = null;
    user.changePasswordDate = Date.now();
    await user.save();

    const userToken = jwt.sign(
        {userName:user.userName , id:user._id},
        process.env.TOKEN_SIGNATURE, {expiresIn:'1d'}
    );
    
    return res.json({message:"Done",userToken});

});


export const signupgmail = catchError(async(req,res,next)=>{


    const {idToken} = req.body;
    const client = new OAuth2Client(process.env.CLIENT_ID);
    async function verify() {
    const ticket = await client.verifyIdToken({
        idToken,
        audience: process.env.CLIENT_ID
    });
    const payload = ticket.getPayload();
    return payload;

}
    const {email , email_verified , name , given_name , family_name , picture} = await verify();
    if (email_verified) {
        
        const user = await userModel.findOne({email:email});
        if (user) {
            //Login
            if (user.provider != 'google') {
                return next(new AppError(`In-Valid User Provider the provider is ${user.provider}`),400);
            }

        const token = jwt.sign(
            {userName:user.userName , id:user._id},
            process.env.TOKEN_SIGNATURE, {expiresIn:'1d'}
        );
    
        return res.status(200).json({message:"Done",token});
    }

    //SIGNUP
    const customPassword = customAlphabet('0123456789asgfdsgefhewhefdsfnkjnwdngwm',9);
    
    const addUser = await userModel.create({firstName:given_name , lastName:family_name,userName:name,password:customPassword(),
        email:email , confirmEmail:true , provider:'google'
    ,profilePicture:{secure_url:picture} });
    
    const userToken = jwt.sign(
        {userName:addUser.userName , id:addUser._id},
        process.env.TOKEN_SIGNATURE, {expiresIn:'1d'}
    );

    return addUser ? res.status(201).json({message:"Done",addUser,userToken}) : res.json({message:"No users added",addUser});

}
    return next(new AppError("In-Valid Gmail account",403));


});