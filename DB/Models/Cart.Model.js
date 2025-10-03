import { Schema , Types, model } from "mongoose";


const cartSchema = new Schema({

    user:{
        type: Types.ObjectId,
        unique:true,
        required:true,
        ref:"User"
    },
    cartItems:[{type: Types.ObjectId , ref:"Course"}],
    totalPrice:{
        type: Number,
        required:true
    },
    totalPriceAfterDiscount:{
        type: Number,
    }
},
{
    timestamps:true
});




const cartModel = model("Cart",cartSchema);
export default cartModel;