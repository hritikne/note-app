import mongoose from "mongoose";

export default async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("connect to db");
  } catch (err) {
    console.log("error connection to database", err);
  }
}
