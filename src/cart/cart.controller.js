import  cartModel  from "../../DB/Models/Cart.Model.js";
import courseModel from "../../DB/Models/Course.Model.js";
import AppError from "../errorHandling/AppError.js";
import catchError from "../errorHandling/ErrorHandling.js";




export const addCourseToCart = catchError(async(req,res,next)=>{

    const {courseId , userId} = req.body;
    const course = await courseModel.findById({_id:courseId});
    if (!course) {
        return next(new AppError("Course is not existed",404));
    }
    
    let cart = await cartModel.findOne({user:userId});

    if (!cart) {
        cart = await cartModel.create({
            user:userId,
            cartItems:[],
            totalPrice:0,
            totalPriceAfterDiscount:0
        }); 
    }

    const existingItem = cart.cartItems.find(item => item == courseId);

    if (existingItem)
        return next(new AppError("Item already exits",400));

    cart.cartItems.push(course);
    cart.totalPrice +=course.price;
    cart.totalPriceAfterDiscount +=course.price;
    await cart.save();
    return res.json({message:"Done",cart});

});

export const showMyCart = catchError(async(req,res,next)=>{
    
    const cart = await cartModel.findOne({user:req.user.id});

    return cart ? res.json({message:"Done",cart}) : next(new AppError("No Cart found",cart));
});