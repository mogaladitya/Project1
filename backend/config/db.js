const mongoose = require("mongoose");
require("dotenv").config(); 
const MONGO_URL = "mongodb+srv://adityamogal0001_db_user:CczHHT8QDdByrg9J@cluster1.zn4jo5m.mongodb.net/?appName=Cluster1"

const connectDB = async () => {
    try {       
        await mongoose.connect(MONGO_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB connected");
    } catch (err) {
        console.error("Error connecting to MongoDB", err);
        process.exit(1);
    }
};

module.exports = connectDB;