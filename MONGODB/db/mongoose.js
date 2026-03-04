import mongoose from 'mongoose';

export const mongo=async()=>{
    try {
        await mongoose.connect('mongodb://localhost:27017/Deepak');
            console.log("Database connected Successfully");
    } catch (error) {
        console.log("error: ",error.message)
    }
}