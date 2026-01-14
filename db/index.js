import mongoose from "mongoose";

export async function connectDB() {
    await mongoose.connect("mongodb://localhost:27017/express-inngest-tut");
    console.log("Connected to MongoDB !!");
}