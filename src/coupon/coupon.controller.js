import cartModel from "../../DB/Models/Cart.Model.js";
import couponModel from "../../DB/Models/Coupon.Model.js";
import courseModel from "../../DB/Models/Course.Model.js";
import AppError from "../errorHandling/AppError.js";
import catchError from "../errorHandling/ErrorHandling.js";
import { v4 as uuidv4 } from 'uuid';


export const createCoupon = catchError(async(req,res,next)=>{
    req.body.code = uuidv4();
    const coupon = await couponModel.create(req.body);
    return coupon ? res.json({message:"Done",coupon}) : next(new AppError("Coupon is not added",400));
});


//Apply Coupon To a Specific Course
export const applyCopoun = catchError(async(req,res,next)=>{

    const {userId , couponCode , courseId} = req.body;

    const cart = await cartModel.findOne({user:userId});

    if (!cart) {
        return next(new AppError("Cart is not found",404));
    }

    const coupon = await couponModel.findOne({code:couponCode});

    if (!coupon.appliedCourses.includes(courseId)) {
        return next(new AppError("Cooupon not include that Course",400));
    }

    if (!coupon) {
        return next(new AppError("Coupon is not found",404));
    }

    if (new Date() > coupon.expiryDate) {
        return next(new AppError("Coupon is expired",400));
    }

    if (!coupon.usedCount) {
        return next(new AppError("Coupon used Count is zero",400));
    }

    const course = await courseModel.findById({_id:courseId});

    course.price = (course.price * coupon.discountValue) / 100;

    coupon.usedCount -=1;

    await coupon.save();

    cart.totalPriceAfterDiscount -= (course.price * coupon.discountValue) / 100;  
    await cart.save();
    return res.json({message:"Done",cart,course});
});



// Applying Coupon to the whole Cart
// export const applyCoupon = catchError(async(req,res,next)=>{

//     const {userId,couponCode} = req.body;

//     const cart = await cartModel.findOne({user:userId});
//     if (!cart) {
//         return next(new AppError("Cart is not found",404));
//     }

//     const coupon = await couponModel.findOne({code:couponCode});
//     if (!coupon) {
//         return next(new AppError("Coupon is not found",404));
//     }

//     if (new Date() > coupon.expiryDate) {
//         return next(new AppError("Coupon is expired",400));
//     }

//     if (!coupon.usedCount) {
//         return next(new AppError("Coupon used Count is zero",400));
//     }
    
//     let discount = coupon.discountValue;
//     cart.totalPrice = (cart.totalPrice*discount) / 100;
//     await cart.save();
//     coupon.usedCount -= 1;
//     await coupon.save();

//     return res.json({message:"Done",cart});

// });