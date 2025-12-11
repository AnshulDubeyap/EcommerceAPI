// mongodb+srv://dubeyanshul2204_db_user:6Abt1mc7gmOtVkNE@ecommercedb.khurfjk.mongodb.net/?appName=ecommerceDB
const mongoose = require("mongoose");

const connectDB = async() => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongo DB is connected");
    } catch (error) {
        console.log("Error is connecting Database : "+ error);
        process.exit(1);
    }
    
};

module.exports = connectDB;