const mongoose=require('mongoose');

const dbconnection=async()=>{
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/todo');
        console.log('Mongo DB connected')
        
    } catch (error) {
        console.log('error: ',error.message)
        
    }
}
module.exports=dbconnection;