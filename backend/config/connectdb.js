import mongoose from "mongoose";

const connectdb = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/oauth");
        console.log("connect to database");        
    } catch (error) {
        console.log("ERROR CONNECTING DB :: ", error);
    }
}

export default connectdb;