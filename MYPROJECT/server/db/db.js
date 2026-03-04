import mongoose from "mongoose";

export async function mongoConnection() {
    try {
        await mongoose.connect('mongodb://localhost:27017/MONGOPROJECT');
        console.log('Mongo DB successfully');
    } catch (error) {
        console.log('Mongo DB not connected');
    }
}