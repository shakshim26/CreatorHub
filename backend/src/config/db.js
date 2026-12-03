const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI.trim());
    console.log("MongoDB Connection Successful");
  } catch (error) {
    console.error("MongoDB Connection failed", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
