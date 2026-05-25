import mongoose from "mongoose";

const MONGODB_URI ="mongodb+srv://anirudhsingh5687:mahi7781@my-project.bjfabpo.mongodb.net/?appName=My-Project";

if (!MONGODB_URI) {
  throw new Error("MongoDB URI missing");
}

export const connectDB = async () => {

  try {

    if (mongoose.connections[0].readyState) {
      return;
    }

    await mongoose.connect(MONGODB_URI);

    console.log("MongoDB Connected");

  } catch (error) {

    console.log(error);

  }
};