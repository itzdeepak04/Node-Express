import mongoose from "mongoose";

const studentSchema=new mongoose.Schema({
    email:{required:true,type:String,unique:true},
    name:{required:true,type:String},
    age:{required:true,type:Number},
    password:{required:true,type:String}
});
export const studentModel=mongoose.model('student',studentSchema);