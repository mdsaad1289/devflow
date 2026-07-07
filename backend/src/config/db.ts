import mongoose from "mongoose";

export async function connectDB(mongoUri: string) {
  mongoose.set("strictQuery", true);
  await mongoose.connect(mongoUri, {
    // options are defaults in mongoose 7+
  } as mongoose.ConnectOptions);
  console.log("MongoDB connected");
}
