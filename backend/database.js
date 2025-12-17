import mongoose from "mongoose";
import config from "./config.js";

export async function connectDatabase() {
    try{
        await mongoose.connect(config.mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("Connected to MongoDB");
    }catch(e){
        console.log(e);
    }
}

connectDatabase();


