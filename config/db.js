const mongoose=require("mongoose");
const {MONGO_URI}=require("./secrets")
const connectDB = async() => {
    try {
        console.log("trying to connect");
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected");
    } catch(err) {
        console.log("Mongodb connection error",err.message);
        process.exit(1);
    }
};

module.exports=connectDB;