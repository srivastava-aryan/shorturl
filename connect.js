import mongoose from 'mongoose';

async function connectDB(url){
    return mongoose.connect(url);
}

// module.exports = connectDB;
export default connectDB;

