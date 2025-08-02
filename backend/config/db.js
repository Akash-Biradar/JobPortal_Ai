import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("db connected successfuly");
  } catch (error) {
    console.log(error);
    // exit(1);    
  }
}

export default connectDb;