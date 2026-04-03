import mongoose from "mongoose";

export const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Mongo DB connected");
    }catch(error){
        cpnsole.log("Mongo DB connection failed : ", error.message);
        process.exit(1);
    }
}  