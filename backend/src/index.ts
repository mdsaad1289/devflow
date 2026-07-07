import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./config/db";
import app from "./app";

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await connectDB(process.env.MONGO_URI || "mongodb://localhost:27017/devflow");
    app.listen(PORT, () => {
      console.log(`DevFlow backend running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
