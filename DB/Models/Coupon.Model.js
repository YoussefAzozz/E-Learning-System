import {Schema , Types, model} from 'mongoose';

const couponSchema = new Schema({
  code: { type: String, unique: true, required: true },
  discountValue: { type: Number, required: true },
  expiryDate: { type: Date, required: true },
  appliedCourses:[{type:Types.ObjectId , ref:"Course"}],
  usedCount: { type: Number, default: 0 } // Tracks how many times the coupon has been used
},{
  timestamps:true
});

// couponSchema.index({ e: 0 }, { expireAfterSeconds: 0 });

const couponModel = model('Coupon', couponSchema);
export default couponModel;