import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    email:{required:true,type:String, unique:true},
    password:{required:true,type:String},
    age:{required:true,type:String}
});
export const USER=mongoose.model('userSingup', userSchema);