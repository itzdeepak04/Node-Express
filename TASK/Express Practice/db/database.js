import mongoose from 'mongoose';

export async function mongo()
{
    try {
        await mongoose.connect('mongodb://localhost:27017/practice');
        console.log('Database connected successfully')
    } catch (error) {
        console.log(error.message);
    }
}