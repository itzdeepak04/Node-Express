import mongoose from "mongoose";

const otpSchema= new mongoose.Schema({
    email:{required:true,type:String, unique:true},
    otp:{required:true,type:String},
    createdAt:{
        type:Date,
        default:Date.now,
        expires:3000
    }

});
export const OTP=mongoose.model('userOtp', otpSchema);