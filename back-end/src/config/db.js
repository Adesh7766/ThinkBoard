import mongoose from "mongoose";

export const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDb connected.");
    }
    catch(error){
        console.log("MongoDb not connected.", error);
    }
}