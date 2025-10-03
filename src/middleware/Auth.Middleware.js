import userModel from "../../DB/Models/User.Model.js";
import AppError from "../errorHandling/AppError.js";
import jwt from "jsonwebtoken";
import catchError from "../errorHandling/ErrorHandling.js";

export const auth = catchError(async (req,res,next)=>{


    const {authorization} = req.headers;

    if(!authorization)
    {
        return next(new AppError("Authorization is required",401));
    }

    if(!authorization?.startsWith(process.env.BEARER_TOKEN))
    {
        return next(new AppError("Authorization is required",401));
    }

    const token = authorization.split(process.env.BEARER_TOKEN)[1];

    const decodedToken = jwt.verify(token,process.env.TOKEN_SIGNATURE);

    if(!decodedToken?.id)
    {
        return next(new AppError("In-Valid token payload",400));
    }

    const user = await userModel.findById({_id:decodedToken.id});

    if ((parseInt(user.changePasswordDate?.getTime() / 1000) > decodedToken.iat)) {
        return next(new AppError("You logged Out , Please login",400));
    }

    if(!user)
    {
        return next(new AppError("In-Valid account",400));
    }

    const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

    // Normalize IPv6 loopback (::1) to IPv4 (127.0.0.1)
    const normalizedIp = ipAddress === '::1' ? '127.0.0.1' : ipAddress;

    console.log('Client IP:', normalizedIp);

    

    req.user = user;    
    req.token = token;
    return next();
});
